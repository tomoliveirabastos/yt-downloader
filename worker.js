import { Worker, isMainThread, parentPort, workerData } from "worker_threads";
import { exec } from 'child_process'

async function runWorker(link, outdir = "files") {
    try {
        const title = await getTitle(link);
        await downloadMp3(link, title, outdir);

        if (parentPort) {
            parentPort.postMessage(`Download concluído: ${title}.mp3`);
        }
    } catch (err) {
        console.error(err);
    }
}

function getTitle(link) {
    return new Promise((resolve, reject) => {
        exec(`yt-dlp --get-title ${link}`, (err, stdout) => {
            if (err) {
                console.error(err);
                reject(err);
            }
            else {
                const title = stdout.trim().replace(/[^a-zA-Z0-9]/g, "_");
                console.log('Título:', title);
                resolve(title);
            }
        });
    });
}

function downloadMp3(link, title, outdir) {
    return new Promise((resolve, reject) => {
        const command = [
            "yt-dlp",
            `-o "${outdir}/${title}.mp3"`,
            "-x",
            "--audio-format mp3",
            "--audio-quality 0",
            link
        ].join(" ")

        exec(command, (err) => {
            if (err) {
                console.error(err); reject(err);
                reject(err);
            }
            else {
                console.log(`Download concluído: ${title}.mp3`);
                resolve();
            }
        });
    })
}

if (!isMainThread) {
    const { link, outdir } = workerData;
    runWorker(
        link,
        outdir ? outdir : "files"
    );
}