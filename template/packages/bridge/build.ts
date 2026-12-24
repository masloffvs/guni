/** Builds src/index.ts of the current app into dist/index.js. Run from the app folder. */
const result = await Bun.build({
  entrypoints: ["src/index.ts"],
  outdir: "dist",
  target: "bun",
  // Elysia reads the source of handlers: with renamed identifiers it silently stops validating `query`
  minify: { whitespace: true, syntax: true, identifiers: false },
  plugins: [
    {
      name: "kafka-wasm",
      // The Kafka client reads a .wasm file next to its sources; this entry of the same package has it inlined
      setup: (build) => {
        const kafka = Bun.resolveSync("@platformatic/kafka", import.meta.dir);
        build.onResolve({ filter: /^@platformatic\/wasm-utils$/ }, () => ({ path: Bun.resolveSync("@platformatic/wasm-utils/bundled", kafka) }));
      },
    },
  ],
});
if (!result.success) throw new AggregateError(result.logs, "Build failed");

export {};
