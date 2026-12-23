
import { createReadStream, createWriteStream } from "node:fs";

const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\ultraHD.webm");

const writeStream = createWriteStream(`${process.cwd()}/Storage/video.webm`);

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("Video copying completed!");
});

readStream.on("error", (err) => {
    console.log("Read error:", err.message);
});

writeStream.on("error", (err) => {
    console.log("Write error:", err.message);
});