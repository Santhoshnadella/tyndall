import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

export interface RaycastHit {
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
  collider: RAPIER.Collider;
  body: RAPIER.RigidBody | null;
  userData?: any;
}

/**
 * TYNDALL — Physics World
 * High-performance WebAssembly 3D physics integration powered by Rapier.
 */
export class PhysicsWorld {
  private _world: RAPIER.World | null = null;
  private _isInitialized: boolean = false;
  private _rigidBodyMeshMap = new Map<RAPIER.RigidBody, THREE.Object3D>();

  public static async initWasm(): Promise<void> {
    await RAPIER.init();
  }

  public async initialize(gravity: { x: number; y: number; z: number } = { x: 0, y: -18.0, z: 0 }): Promise<void> {
    await PhysicsWorld.initWasm();
    this._world = new RAPIER.World(gravity);
    this._isInitialized = true;
    console.info('[PhysicsWorld] Rapier 3D WASM initialized successfully.');
  }

  public step(fixedDelta: number): void {
    if (!this._world || !this._isInitialized) return;

    this._world.timestep = fixedDelta;
    this._world.step();

    // Synchronize dynamic rigid bodies to Three.js meshes
    for (const [body, mesh] of this._rigidBodyMeshMap.entries()) {
      if (body.bodyType() === RAPIER.RigidBodyType.Dynamic) {
        const translation = body.translation();
        const rotation = body.rotation();
        mesh.position.set(translation.x, translation.y, translation.z);
        mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);
      }
    }
  }

  /**
   * Creates a static box collider for terrain, platforms, or walls.
   */
  public createStaticBox(
    position: THREE.Vector3,
    halfExtents: THREE.Vector3,
    mesh?: THREE.Object3D,
    userData?: any
  ): { body: RAPIER.RigidBody; collider: RAPIER.Collider } {
    if (!this._world) throw new Error('PhysicsWorld not initialized');

    const bodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(position.x, position.y, position.z);
    const body = this._world.createRigidBody(bodyDesc);
    const colliderDesc = RAPIER.ColliderDesc.cuboid(halfExtents.x, halfExtents.y, halfExtents.z);
    const collider = this._world.createCollider(colliderDesc, body);

    if (userData) {
      (collider as any).userData = userData;
    }
    if (mesh) {
      this._rigidBodyMeshMap.set(body, mesh);
    }
    this._world.updateSceneQueries();
    return { body, collider };
  }

  /**
   * Removes a rigid body and its attached colliders from the simulation.
   */
  public removeRigidBody(body: RAPIER.RigidBody): void {
    if (!this._world) return;
    this._rigidBodyMeshMap.delete(body);
    this._world.removeRigidBody(body);
    this._world.updateSceneQueries();
  }

  /**
   * Creates a dynamic physics box (e.g. pushable blocks).
   */
  public createDynamicBox(
    position: THREE.Vector3,
    halfExtents: THREE.Vector3,
    mass: number = 10.0,
    mesh?: THREE.Object3D,
    userData?: any
  ): { body: RAPIER.RigidBody; collider: RAPIER.Collider } {
    if (!this._world) throw new Error('PhysicsWorld not initialized');

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(position.x, position.y, position.z)
      .setAdditionalMass(mass);
    const body = this._world.createRigidBody(bodyDesc);
    const colliderDesc = RAPIER.ColliderDesc.cuboid(halfExtents.x, halfExtents.y, halfExtents.z)
      .setFriction(0.6)
      .setRestitution(0.1);
    const collider = this._world.createCollider(colliderDesc, body);

    if (userData) {
      (collider as any).userData = userData;
    }
    if (mesh) {
      this._rigidBodyMeshMap.set(body, mesh);
    }
    this._world.updateSceneQueries();
    return { body, collider };
  }

  /**
   * Performs an immediate physics raycast against all colliders.
   */
  public castRay(
    origin: THREE.Vector3,
    direction: THREE.Vector3,
    maxDistance: number = 100.0,
    solid: boolean = true
  ): RaycastHit | null {
    if (!this._world) return null;

    this._world.updateSceneQueries();

    const ray = new RAPIER.Ray(
      { x: origin.x, y: origin.y, z: origin.z },
      { x: direction.x, y: direction.y, z: direction.z }
    );

    const hit = this._world.castRayAndGetNormal(ray, maxDistance, solid);
    if (hit) {
      const hitPoint = new THREE.Vector3(
        origin.x + direction.x * hit.timeOfImpact,
        origin.y + direction.y * hit.timeOfImpact,
        origin.z + direction.z * hit.timeOfImpact
      );
      const hitNormal = new THREE.Vector3(hit.normal.x, hit.normal.y, hit.normal.z);
      const collider = hit.collider;
      const body = collider.parent();

      return {
        point: hitPoint,
        normal: hitNormal,
        distance: hit.timeOfImpact,
        collider,
        body,
        userData: (collider as any).userData,
      };
    }
    return null;
  }

  public get rawWorld(): RAPIER.World | null {
    return this._world;
  }

  public get isInitialized(): boolean {
    return this._isInitialized;
  }

  public dispose(): void {
    if (this._world) {
      this._world.free();
      this._world = null;
    }
    this._rigidBodyMeshMap.clear();
    this._isInitialized = false;
  }
}
