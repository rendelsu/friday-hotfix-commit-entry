import fs from "fs";

// Friday 5 PM Hotfix: one commit subject line, at most 100 characters.
// Revision: Friday named outright, so the log line needs no context.
const line = "hotfix: roll back Friday's 4:58 deploy that took checkout down with it";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
