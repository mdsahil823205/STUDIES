import graph from "../agents/graph.js"


export const practiceController = async (req, res) => {
    try {
        const { prompt } = req.body
        const result = await graph.invoke({
            messages: { role: "human", content: prompt }
        })
        const finalMessage = await result.messages[result.messages.length - 1]
        console.log(finalMessage.text)
        res.status(200).json({
            message: "sucessfully",
            aiReult: finalMessage.content
        })
    } catch (err) {
        console.log(err)
        res.send(err)
    }
}
