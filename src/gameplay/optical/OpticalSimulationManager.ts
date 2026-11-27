import * as THREE from 'three';
import { IOpticalComponent, OpticalRay, OpticalSegment, SPECTRAL_COLORS, SPECTRAL_EMISSIVE } from './OpticalTypes';
import { OpticalLightSource, OpticalReceiver } from './OpticalComponents';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';

/**
 * TYNDALL — Optical Simulation Manager
 * Evaluates light beam propagation, component intersections, reflections,
 * loop clamping (max 16 bounces), energy conservation, and visual laser beam rendering.
 */
export class OpticalSimulationManager {
  private _components = new Map<string, IOpticalComponent>();
  private _physicsWorld: PhysicsWorld;
  private _scene: THREE.Scene;

  // Max recursion limits to guarantee deterministic execution
  public static readonly MAX_RAY_DEPTH: number = 16;
  public static readonly MAX_TOTAL_SEGMENTS: number = 64;

  // Active simulated segments for current frame
  private _activeSegments: OpticalSegment[] = [];

  // Visual Beam Rendering
  private _beamContainer: THREE.Group;
  private _beamMeshes: THREE.Mesh[] = [];
  private _sparkPoints: THREE.PointLight[] = [];

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld) {
    this._scene = scene;
    this._physicsWorld = physicsWorld;

    this._beamContainer = new THREE.Group();
    this._beamContainer.name = 'TyndallOpticalBeams';
    this._scene.add(this._beamContainer);
  }

  public registerComponent(comp: IOpticalComponent): void {
    this._components.set(comp.id, comp);
  }

  public unregisterComponent(id: string): void {
    this._components.delete(id);
  }

  public getComponent<T extends IOpticalComponent>(id: string): T | undefined {
    return this._components.get(id) as T | undefined;
  }

  /**
   * Main simulation step: Traces all light sources and computes ray reflections.
   */
  public update(deltaTime: number, additionalRays: OpticalRay[] = []): void {
    this._activeSegments = [];

    // 1. Collect initial rays from registered light sources
    const rayQueue: OpticalRay[] = [...additionalRays];
    for (const comp of this._components.values()) {
      if (comp.type === 'SOURCE' && (comp as OpticalLightSource).isActive) {
        const sourceRay = (comp as OpticalLightSource).emitRay();
        if (sourceRay) {
          rayQueue.push(sourceRay);
        }
      }
    }

    // 2. Trace ray tree with cycle detection and depth clamping
    let totalSegmentsComputed = 0;
    while (rayQueue.length > 0 && totalSegmentsComputed < OpticalSimulationManager.MAX_TOTAL_SEGMENTS) {
      const currentRay = rayQueue.shift()!;
      if (currentRay.bounceIndex >= OpticalSimulationManager.MAX_RAY_DEPTH || currentRay.intensity < 0.05) {
        continue;
      }

      // Physics raycast along current direction
      const maxRayDist = 60.0;
      const hit = this._physicsWorld.castRay(currentRay.origin, currentRay.direction, maxRayDist);

      let endPoint: THREE.Vector3;
      let hitComponent: IOpticalComponent | undefined;

      if (hit) {
        endPoint = hit.point;
        if (hit.userData && (hit.userData as IOpticalComponent).handleRayIntersection) {
          hitComponent = hit.userData as IOpticalComponent;
        }
      } else {
        // No obstacle hit: ray travels to infinity/skybox
        endPoint = currentRay.origin.clone().add(currentRay.direction.clone().multiplyScalar(maxRayDist));
      }

      // Record visual segment
      this._activeSegments.push({
        start: currentRay.origin.clone(),
        end: endPoint.clone(),
        wavelength: currentRay.wavelength,
        intensity: currentRay.intensity,
        hitComponentId: hitComponent?.id,
        hitNormal: hit?.normal,
      });
      totalSegmentsComputed++;

      // If an optical component was struck, calculate outgoing rays
      if (hit && hitComponent) {
        const outgoingRays = hitComponent.handleRayIntersection(currentRay, hit.point, hit.normal);
        for (const outRay of outgoingRays) {
          rayQueue.push(outRay);
        }
      }
    }

    // 3. Update optical receivers charge levels
    for (const comp of this._components.values()) {
      if (comp.type === 'RECEIVER') {
        (comp as OpticalReceiver).update(deltaTime);
      }
    }

    // 4. Update visual 3D beam meshes
    this.renderVisualBeams();
  }

  /**
   * Renders high-fidelity glowing laser cylinders along optical paths.
   */
  private renderVisualBeams(): void {
    // Hide or recycle existing beam meshes
    const requiredMeshes = this._activeSegments.length;

    // Expand mesh pool if needed
    while (this._beamMeshes.length < requiredMeshes) {
      const beamGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.0, 8);
      // Default cylinder is aligned along Y axis; orient so Z points along ray
      beamGeo.rotateX(Math.PI / 2);

      const beamMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x58a6ff,
        emissiveIntensity: 4.0,
        roughness: 0.2,
        metalness: 0.8,
        transparent: true,
        opacity: 0.92,
      });

      const mesh = new THREE.Mesh(beamGeo, beamMat);
      this._beamMeshes.push(mesh);
      this._beamContainer.add(mesh);

      // Spark point light at beam bounce point
      const sparkLight = new THREE.PointLight(0x58a6ff, 1.5, 4);
      this._sparkPoints.push(sparkLight);
      this._beamContainer.add(sparkLight);
    }

    // Position and color each active beam segment
    for (let i = 0; i < this._beamMeshes.length; i++) {
      const mesh = this._beamMeshes[i];
      const spark = this._sparkPoints[i];

      if (i < this._activeSegments.length) {
        const seg = this._activeSegments[i];
        mesh.visible = true;
        spark.visible = true;

        // Position at midpoint between start and end
        const midPoint = new THREE.Vector3().addVectors(seg.start, seg.end).multiplyScalar(0.5);
        mesh.position.copy(midPoint);

        // Orient mesh to point from start to end
        mesh.lookAt(seg.end);

        // Scale length along Z axis
        const length = seg.start.distanceTo(seg.end);
        mesh.scale.set(1.0, 1.0, length);

        // Color beam according to spectral wavelength
        const color = SPECTRAL_COLORS[seg.wavelength];
        const emissive = SPECTRAL_EMISSIVE[seg.wavelength];
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.color.setHex(color);
        mat.emissive.setHex(emissive);
        mat.emissiveIntensity = 3.0 * seg.intensity;

        // Spark light at hit destination
        spark.position.copy(seg.end);
        spark.color.setHex(emissive);
        spark.intensity = 2.0 * seg.intensity;
      } else {
        mesh.visible = false;
        spark.visible = false;
      }
    }
  }

  public get activeSegments(): OpticalSegment[] {
    return this._activeSegments;
  }

  public resetAllComponents(): void {
    for (const comp of this._components.values()) {
      comp.reset();
    }
  }

  public dispose(): void {
    for (const mesh of this._beamMeshes) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
    this._beamMeshes = [];
    this._sparkPoints = [];
    this._components.clear();
    this._scene.remove(this._beamContainer);
  }
}
