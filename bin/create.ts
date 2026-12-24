#!/usr/bin/env bun
/** Создаёт проект из template/: bunx github:masloffvs/guni my-app */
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
  fail("Использование: bunx github:masloffvs/guni <папка> [--no-install]");
}

const target = resolve(folder!);
const name = basename(target).toLowerCase();
// Имя идёт в package.json и в имя проекта Docker Compose
if (!/^[a-z0-9][a-z0-9_-]*$/.test(name)) fail(`Имя «${name}» не подходит: только латиница, цифры, «-» и «_».`);

await mkdir(target, { recursive: true });
if ((await readdir(target)).some((f) => f !== ".git")) fail(`Папка ${target} не пустая.`);

await cp(join(import.meta.dir, "../template"), target, { recursive: true });
// При упаковке .gitignore и bunfig.toml выбрасываются, поэтому в шаблоне они лежат под другими именами
await rename(join(target, "gitignore"), join(target, ".gitignore"));
await rename(join(target, "env.example"), join(target, ".env.example"));
await rename(join(target, "apps/web/bunfig"), join(target, "apps/web/bunfig.toml"));

for (const file of ["package.json", "compose.yaml", "README.md", "apps/web/src/index.html", "apps/web/src/App.tsx"]) {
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
  if (!install.success) fail("Файлы созданы, но bun install не прошёл. Запусти его в папке проекта ещё раз.");
}

console.log(`
Проект ${name} готов: ${target}

  cd ${folder}${flags.includes("--no-install") ? "\n  bun install" : ""}
  bun run up     всё в Docker, http://localhost:3000
  bun dev        разработка с hot reload
`);
