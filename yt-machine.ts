import { readFileSync, writeFileSync, existsSync } from "fs";
import { Worker } from "worker_threads";

export class YtMachine {
    private outDir: string
    private jsonFile: string

    constructor(jsonFile = "links.json", outDir = "files") {
        this.outDir = outDir;
        this.jsonFile = jsonFile;
    }

    saveLink(link: string) {
        const links: string[] = existsSync(this.jsonFile)
            ? JSON.parse(readFileSync(this.jsonFile, "utf-8"))
            : [];

        links.push(link);
        writeFileSync(this.jsonFile, JSON.stringify(links, null, 2));
        console.log(`Link saved: ${link}`);
    }

    executeDownload() {
        if (!existsSync(this.jsonFile)) {
            console.log("No links to download.");
            return;
        }

        const links: string[] = JSON.parse(readFileSync(this.jsonFile, "utf-8"));
        if (links.length === 0) {
            console.log("No links to download.");
            return;
        }

        console.log("Starting download for the following links:");

        links.forEach((link, index) => {
            console.log(`${index + 1}. ${link}`);
        });

        const jobs = links.map(link => {
            return new Promise<void>((resolve, reject) => {
                const worker = new Worker("./worker.js", {
                    workerData: { link, outdir: this.outDir }
                });
                worker.on("message", (message) => {
                    console.log(`Worker message: ${message}`);
                });
                worker.on("exit", resolve);
                worker.on("error", reject);
            });
        });

        Promise.allSettled(jobs).then((results) => {
            console.log("All downloads completed.", results);
        });
    }
}
