// Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// Writes the resignation letter (one line, <=199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
import fs from "node:fs";
import path from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const line = "After nine years of faithful service and 3,285 ignored alarms, I hereby resign, effective tomorrow at 6:00 a.m. \u2014 your phone has been briefed for the handover and wishes you luck.";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
