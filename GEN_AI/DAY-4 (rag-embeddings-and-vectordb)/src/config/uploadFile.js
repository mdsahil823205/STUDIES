import fs from "fs"
import { PDFParse } from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import vectorStore from "../service/vectordb.js";

const uploadFile = async () => {
    const path = "./grocery.pdf"
    const buffer = fs.readFileSync(path)
    const pdf = new PDFParse({ data: buffer })
    const { text } = await pdf.getText()
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 700,
        chunkOverlap: 100,
    })
    const splitText = await splitter.createDocuments([text])
    console.log("Split Chunks : ", splitText.length)

    await vectorStore.addDocuments(splitText)
    console.log(`Indexed ${splitText.length} chunks.`);
}
export default uploadFile