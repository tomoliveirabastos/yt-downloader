import { CliCoreType } from "./types.js";
import { YtMachine } from "./yt-machine.js";

export class CliCore {
    private ytMachine: YtMachine;

    constructor(private args: CliCoreType) {
        this.ytMachine = new YtMachine(args.jsonFile, args.outDir);
    }

    executeArgs() {
        const { saveLink, executeDownload } = this.args;

        if (saveLink) {
            this.saveLink(saveLink);
        }

        if (executeDownload) {
            this.executeDownload();
        }
    }

    private saveLink(link: string) {
        this.ytMachine.saveLink(link);
    }

    private executeDownload() {
        this.ytMachine.executeDownload();
    }
}