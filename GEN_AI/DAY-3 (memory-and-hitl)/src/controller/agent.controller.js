import graph from "../agents/graph.js";

export const agentContoller = async (req, res) => {
  try {
    const { prompt } = req.body;
    const result = await graph.invoke(
      {
        messages: [{ role: "human", content: prompt }],
      },
      { configurable: { thread_id: "1" } },
    );

    const lastMessage = result.messages[result.messages.length - 1];
    console.log(lastMessage.content);
    res.status(201).json({
      message: lastMessage.content,
    });
  } catch (err) {
    console.log(err);
  }
};
