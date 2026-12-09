import { MeshPhysicalMaterial } from "three";
import type { Look } from "./looks";

const FEED_MARK = 0.55;

const vertexHead = "attribute float cut;\nvarying float vCut;\nvarying float vAxis;";
const vertexBody = "vCut = cut;\nvAxis = position.y;";
const fragmentHead = [
  "uniform float stockRoughness;",
  "uniform float stockShade;",
  "uniform float feedMark;",
  "varying float vCut;",
  "varying float vAxis;",
].join("\n");
const colorBody =
  "diffuseColor.rgb *= vCut < 0.25 ? stockShade : 1.0 - clamp((1.0 - vCut) * 0.36, 0.0, 0.18);";
const roughnessBody = [
  "float markWidth = fwidth(vAxis) / feedMark;",
  "float mark = (0.5 + 0.5 * sin(vAxis * 6.2831853 / feedMark)) * clamp(1.0 - markWidth * 2.5, 0.0, 1.0);",
  "roughnessFactor = vCut < 0.25 ? stockRoughness : clamp(roughnessFactor + (1.0 - vCut) * (0.55 + 0.25 * mark), 0.04, 1.0);",
].join("\n");

export const createSurface = () => {
  const uniforms = {
    stockRoughness: { value: 0.55 },
    stockShade: { value: 0.6 },
    feedMark: { value: FEED_MARK },
  };
  const material = new MeshPhysicalMaterial({ metalness: 1, roughness: 0.2 });
  material.anisotropyRotation = Math.PI / 2;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${vertexHead}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${fragmentHead}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${colorBody}`)
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>\n${roughnessBody}`,
      );
  };

  const setLook = (look: Look) => {
    material.color.set(look.color);
    material.metalness = look.metalness;
    material.roughness = look.roughness;
    material.envMapIntensity = look.env;
    material.anisotropy = look.anisotropy;
    material.clearcoat = look.metalness > 0.5 ? 0 : 0.3;
    material.clearcoatRoughness = 0.4;
    uniforms.stockRoughness.value = Math.min(1, look.roughness + 0.5);
    uniforms.stockShade.value = look.stock;
    material.needsUpdate = true;
  };

  return { material, setLook };
};
