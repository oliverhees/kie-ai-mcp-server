import { Seed3dModelSchema } from "../fork-schemas.js";
import { marketTool, pick } from "./market-tool.js";

export const seed3dModelTool = marketTool({
  name: "seed3d_model",
  description:
    "ByteDance Seed3D 3.0: turn photos of an object into a 3D model (glb, obj, usd, usdz, fbx, 3mf, stl; PBR textures or plain white), or paint textures onto an existing GLB (mesh_url). The result is a ZIP file.",
  category: "image",
  schema: Seed3dModelSchema,
  apiType: "seed3d-model",
  build(r) {
    const mode = r.mesh_url ? "mesh-to-texture" : "image-to-3d";
    return {
      model: `bytedance/seed3d-3-0-${mode}`,
      input: pick(r, [
        "mesh_url",
        "front_image_url",
        "back_image_url",
        "left_image_url",
        "right_image_url",
        "top_image_url",
        "bottom_image_url",
        "geometry_quality",
        "face_count",
        "geometry_detail",
        "texture",
        "texture_resolution",
        "preserve_uv",
        "file_format",
      ]),
      label: `Seed3D 3.0 ${mode}`,
      parameters: { mode, file_format: r.file_format ?? "glb" },
    };
  },
  hints: {
    front_image_url: "Required: front photo of one object, plain background",
    mesh_url: "Texture mode: direct GLB link, no ZIP",
    file_format: "glb (default), obj, usd, usdz, fbx, 3mf; stl untextured only",
  },
});
