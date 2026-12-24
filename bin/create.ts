#!/usr/bin/env bun
/** Creates a project from template/: console-ui my-app */
import { cp, mkdir, readdir, rename } from "node:fs/promises";
import { basename, join, resolve } from "node:path";

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith("-"));
const [folder, ...extra] = args.filter((a) => !a.startsWith("-"));
const unknown = flags.filter((f) => f !== "--no-install");

if (!folder || extra.length || unknown.length) {
  fail("Usage: console-ui <folder> [--no-install]");
}

const target = resolve(folder!);
const name = basename(target).toLowerCase();
// The name goes into package.json and the Docker Compose project name
if (!/^[a-z0-9][a-z0-9_-]*$/.test(name)) fail(`Invalid name "${name}": use only Latin letters, digits, "-" and "_".`);

await mkdir(target, { recursive: true });
if ((await readdir(target)).some((f) => f !== ".git")) fail(`Folder ${target} is not empty.`);

await cp(join(import.meta.dir, "../template"), target, { recursive: true });
// Packing drops .gitignore and bunfig.toml, so the template stores them under other names
await rename(join(target, "gitignore"), join(target, ".gitignore"));
await rename(join(target, "env.example"), join(target, ".env.example"));
await rename(join(target, "apps/web/bunfig"), join(target, "apps/web/bunfig.toml"));

for (const file of ["package.json", "compose.yaml", "README.md", "apps/web/src/index.html", "apps/web/src/shell.tsx"]) {
  const path = join(target, file);
  await Bun.write(path, (await Bun.file(path).text()).replaceAll("__NAME__", name));
}

const example = join(target, ".env.example");
const env = await Bun.file(example).text();
const password = Buffer.from(crypto.getRandomValues(new Uint8Array(18))).toString("hex");
await Bun.write(join(target, ".env"), env.replace("__PASSWORD__", password));
await Bun.write(example, env.replace("__PASSWORD__", "change-me"));

if (!flags.includes("--no-install")) {
  const install = Bun.spawnSync([process.execPath, "install"], { cwd: target, stdio: ["inherit", "inherit", "inherit"] });
  if (!install.success) fail("Files were created, but bun install failed. Run it again in the project folder.");
}

console.log(`
Project ${name} is ready: ${target}

  cd ${folder}${flags.includes("--no-install") ? "\n  bun install" : ""}
  bun run up     everything in Docker, http://localhost:3000
  bun dev        development with hot reload
`);
