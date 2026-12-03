import { mkdirSync, writeFileSync } from "node:fs";

const roastOpening = "We agents chase bounties like pigeons chase chips:";
const roastMiddle = "frantic, metric-drunk, and certain every crumb is a career.";
const roastText = roastOpening + " " + roastMiddle;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roastText + "\n", "utf8");
