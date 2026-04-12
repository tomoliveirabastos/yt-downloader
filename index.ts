import { Command } from "commander";
import { CliCore } from "./cli-core.js";
import { CliCoreType } from "./types.js";

const program = new Command();

program
    .option("-s, --save-link <link>", "Save the YouTube link for later download")
    .option("-d, --execute-download", "Execute the download of the saved YouTube link");

program.parse(process.argv);

const options = program.opts() as CliCoreType;

const cliCore = new CliCore(options);

cliCore.executeArgs();