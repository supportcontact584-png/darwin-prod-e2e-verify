import spawn from "cross-spawn";
import ms from "ms";

export function parseDurationMs(label) {
  return ms(label);
}

export function runEcho(message) {
  const result = spawn.sync(process.execPath, ["-e", "process.stdout.write(process.argv[1])", message], {
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(`echo failed with status ${result.status}`);
  }
  return result.stdout;
}
