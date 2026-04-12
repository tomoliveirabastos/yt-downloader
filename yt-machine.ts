import { readFileSync, writeFileSync, existsSync } from "fs";
import { Worker } from "worker_threads";

const LINKS_FILE = "links.json";

export class YtMachine {
    private outDir: string

    constructor(outDir = "files") {
        this.outDir = outDir;
    }

    saveLink(link: string) {
        const links: string[] = existsSync(LINKS_FILE)
            ? JSON.parse(readFileSync(LINKS_FILE, "utf-8"))
            : [];

        links.push(link);
        writeFileSync(LINKS_FILE, JSON.stringify(links, null, 2));
        console.log(`Link saved: ${link}`);
    }

    executeDownload() {
        if (!existsSync(LINKS_FILE)) {
            console.log("No links to download.");
            return;
        }

        const links: string[] = JSON.parse(readFileSync(LINKS_FILE, "utf-8"));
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
