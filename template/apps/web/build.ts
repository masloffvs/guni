import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
const result = await Bun.build({
  entrypoints: ["server.ts"],
  outdir: "dist",
  // Absolute asset URLs: relative ones break on nested pages
  publicPath: "/",
  target: "bun",
  minify: true,
  // Memoizes components automatically; works only here, `bun dev` skips it
  reactCompiler: true,
  plugins: [tailwind],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
if (!result.success) throw new AggregateError(result.logs, "Build failed");
console.log("dist:", result.outputs.length, "files");
