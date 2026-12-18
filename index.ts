import { runWorker } from './downloader';
import express from 'express';

const app = express();
const port = 3000;

app.get('/download', async (req, res) => {
    const link = req.query.link as string;
    const outdir = req.query.outdir as string || "files";

    if (!link) {
        return res.status(400).send('Missing "link" query parameter.');
    }

    try {
        await runWorker(link, outdir);
        res.send(`Download initiated for: ${link}`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error initiating download.');
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});