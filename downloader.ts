import { exec } from 'child_process'

export async function runWorker(link: string, outdir = "files") {
    try {
        const title = await getTitle(link);
        await downloadMp3(link, title, outdir);

    } catch (err) {
        console.error(err);
    }
}

export function getTitle(link: string): Promise<string> {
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

export function downloadMp3(link: string, title: string, outdir: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const command = [
            "yt-dlp",
            `-o "${outdir}/${title}.mp3"`,
            "-x",
            "--cookies ./cookies.txt",
            "--cookies-from-browser chrome",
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