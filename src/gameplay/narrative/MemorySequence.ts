/**
 * TYNDALL — MemorySequence
 * Narrative holographic projection system.
 * Renders ethereal ancient architect figures and floating optical glyphs
 * when player illuminates ancient resonance foci.
 */

import * as THREE from 'three';

export interface MemoryFigure {
  group: THREE.Group;
  initialPos: THREE.Vector3;
  targetPos: THREE.Vector3;
}

export class MemorySequence {
  private _group: THREE.Group;
  private _figures: MemoryFigure[] = [];
  private _glyphs: THREE.Mesh[] = [];
  private _projectionLight: THREE.PointLight;
  private _isPlaying: boolean = false;
  private _progress: number = 0;
  private _duration: number = 12.0; // 12 second sequence
  private _onComplete: (() => void) | null = null;

  constructor(origin: THREE.Vector3 = new THREE.Vector3(0, 0, 0)) {
    this._group = new THREE.Group();
    this._group.position.copy(origin);
    this._group.visible = false;

    // Cyan holographic resonance point light
    this._projectionLight = new THREE.PointLight(0x38bdf8, 2.5, 20);
    this._projectionLight.position.set(0, 3.5, 0);
    this._group.add(this._projectionLight);

    // Ethereal architect figure representations (slender geometric silhouettes)
    const architectMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.7
    });

    for (let i = 0; i < 3; i++) {
      const figureGroup = new THREE.Group();
      // Torso / robe
      const bodyGeo = new THREE.CylinderGeometry(0.2, 0.45, 2.2, 8);
      const body = new THREE.Mesh(bodyGeo, architectMat);
      body.position.y = 1.1;
      figureGroup.add(body);

      // Head / halo
      const headGeo = new THREE.TorusGeometry(0.25, 0.05, 8, 16);
      const head = new THREE.Mesh(headGeo, architectMat);
      head.position.y = 2.4;
      head.rotation.x = Math.PI / 2;
      figureGroup.add(head);

      // Radial position around sanctuary focus
      const angle = (i / 3) * Math.PI * 2;
      const initPos = new THREE.Vector3(Math.cos(angle) * 3.5, 0, Math.sin(angle) * 3.5);
      const targPos = new THREE.Vector3(Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0);

      figureGroup.position.copy(initPos);
      figureGroup.lookAt(0, 1.2, 0);
      this._group.add(figureGroup);

      this._figures.push({
        group: figureGroup,
        initialPos: initPos,
        targetPos: targPos
      });
    }

    // Floating ancient glyph rings
    const glyphGeo = new THREE.RingGeometry(0.8, 1.0, 6);
    const glyphMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });

    for (let g = 0; g < 4; g++) {
      const glyph = new THREE.Mesh(glyphGeo, glyphMat);
      glyph.position.set(0, 1.5 + g * 0.8, 0);
      glyph.rotation.x = Math.PI / 2;
      this._group.add(glyph);
      this._glyphs.push(glyph);
    }
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get isPlaying(): boolean {
    return this._isPlaying;
  }

  public get progress(): number {
    return this._progress;
  }

  public trigger(onComplete?: () => void): void {
    if (this._isPlaying) return;
    this._isPlaying = true;
    this._progress = 0;
    this._group.visible = true;
    if (onComplete) {
      this._onComplete = onComplete;
    }
    console.log('[MemorySequence] Ancient resonance triggered: Holographic memory projecting...');
  }

  public update(deltaTime: number): void {
    if (!this._isPlaying) return;

    this._progress += deltaTime / this._duration;
    const t = Math.min(1.0, this._progress);

    // Light pulsing and intensity envelope (fade in, peak, fade out)
    const envelope = Math.sin(t * Math.PI);
    this._projectionLight.intensity = envelope * 3.5;

    // Animate figure positions moving forward to center focus
    for (const fig of this._figures) {
      fig.group.position.lerpVectors(fig.initialPos, fig.targetPos, t);
      // Gentle floating bob
      fig.group.position.y = Math.sin(t * 8.0) * 0.1;
    }

    // Spin glyph rings in opposite directions
    for (let g = 0; g < this._glyphs.length; g++) {
      const dir = g % 2 === 0 ? 1 : -1;
      this._glyphs[g].rotation.z += deltaTime * (0.8 + g * 0.3) * dir;
      this._glyphs[g].scale.setScalar(1.0 + Math.sin(t * 6.0 + g) * 0.15);
    }

    if (this._progress >= 1.0) {
      this._isPlaying = false;
      this._group.visible = false;
      console.log('[MemorySequence] Projection concluded.');
      if (this._onComplete) {
        this._onComplete();
        this._onComplete = null;
      }
    }
  }
}
