import * as THREE from 'three';

/**
 * TYNDALL — Shader Enhancements (GFX-03)
 * Injects grazing-angle Fresnel rim illumination into standard/physical PBR materials
 * so crystals, portals, and optical instruments catch light cinematically.
 */
export function applyFresnelRim(
  material: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial,
  rimColorHex: number = 0x38bdf8,
  power: number = 3.0,
  intensity: number = 1.25
): void {
  const rimColor = new THREE.Color(rimColorHex);
  const prevCompile = material.onBeforeCompile;

  material.onBeforeCompile = (shader, renderer) => {
    if (prevCompile) prevCompile(shader, renderer);

    shader.uniforms.uRimColor = { value: rimColor };
    shader.uniforms.uRimPower = { value: power };
    shader.uniforms.uRimIntensity = { value: intensity };

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uRimColor;
         uniform float uRimPower;
         uniform float uRimIntensity;`
      )
      .replace(
        '#include <dithering_fragment>',
        `vec3 viewDirNorm = normalize(vViewPosition);
         float fresnelRim = pow(1.0 - clamp(dot(normal, viewDirNorm), 0.0, 1.0), uRimPower);
         gl_FragColor.rgb += uRimColor * fresnelRim * uRimIntensity;
         #include <dithering_fragment>`
      );
  };
  material.needsUpdate = true;
}
