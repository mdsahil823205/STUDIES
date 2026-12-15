import Groq from "groq-sdk";
const groqContoller = async (req, res) => {
  try {
    const { userinput } = req.body;
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
    const response = await groq.chat.completions.create({
      messages: [{ role: "user", content: userinput }],
      model: "openai/gpt-oss-20b"
    });

    res.status(201).json(
      { reply: response.choices[0]?.message?.content }
    )
  } catch (error) { }
};
export default groqContoller;
