import { createReadStream, readFileSync } from "node:fs";
import { StringDecoder } from "node:string_decoder";
// import { readFile } from "node:fs/promises"

// const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\ultraHD.webm", 'utf-8');
const readStream = createReadStream("C:\\Users\\kamal\\Desktop\\kamalpratapsingh.png", 'utf-8');

const decoder = new StringDecoder("utf-8");

readStream.on("data", (chunk) => {
    // console.log(chunk.toString())
    console.log(decoder.write(chunk))
})

readStream.on("end", () => {
    console.log(decoder.end());
    console.log('Reading completed')
})

readStream.on("error", (err) => {
    console.log(err.message)
})

readStream.on("close", () => {
    console.log("Stream closed!")
})