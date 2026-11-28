import { spawn } from "node:child_process";
import { resolve } from "node:path";

const nextBin = resolve(process.cwd(), "node_modules/next/dist/bin/next");
const wasmDir = resolve(process.cwd(), "node_modules/@next/swc-wasm-nodejs");
const nextProcess = spawn(process.execPath, [nextBin, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: { ...process.env, NEXT_TEST_WASM_DIR: wasmDir },
});

nextProcess.on("exit", (code) => process.exit(code ?? 1));
