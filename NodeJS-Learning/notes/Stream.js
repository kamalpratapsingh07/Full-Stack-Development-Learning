
import { createReadStream, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises"

const data = await readFile("C:\\Users\\kamal\\Downloads\\4k.webm", 'utf-8');
const data = await readFileSync("C:\\Users\\kamal\\Downloads\\4k.webm");
const data = await readFile("C:\\Users\\kamal\\Desktop\\ultraHD.webm");
const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\ultraHD.webm", 'utf-8');
const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\ultraHD.webm", 'utf-8');
const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\kamalpratapsingh.png", 'utf-8');

readStream.on("data", (chunk) => {
    console.log(chunk.toString())
})

readStream.on("end", () => {
    console.log('Reading completed')
})

readStream.on("error", (err) => {
    console.log(err.message)
})

readStream.on("close", () => {
    console.log("Stream closed!")
})

