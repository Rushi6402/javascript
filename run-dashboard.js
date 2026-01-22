import { execSync } from "child_process";

const sessions = process.argv[2];


execSync("node tracker.js " + sessions, { stdio: "inherit" });
execSync("node motivate.js " + sessions, { stdio: "inherit" });