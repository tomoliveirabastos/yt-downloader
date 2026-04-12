#! /usr/bin/env node
import { Command } from "commander";
import { CliCore } from "./cli-core.js";
import { CliCoreType } from "./types.js";

const program = new Command();

program
    .option("-s, --save-link <link>", "Save the YouTube link for later download")
    .option("-d, --execute-download", "Execute the download of the saved YouTube link")
    .option("-o, --out-dir <dir>", "Specify the output directory for downloaded files", "./files")
    .option("-j, --json-file <file>", "Specify the JSON file to store links", "./links.json");

program.parse(process.argv);

const options = program.opts() as CliCoreType;
const cliCore = new CliCore(options);
cliCore.executeArgs();