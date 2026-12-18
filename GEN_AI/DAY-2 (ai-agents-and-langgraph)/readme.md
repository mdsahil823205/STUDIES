# 🤖 DAY-2: AI Agents, Tool Calling & LangGraph Workflows

DAY-1 mein humne dekha ki ek normal LLM sirf apni purani training knowledge se jawab deta hai — wo live weather nahi bata sakta, internet search nahi kar sakta, aur na hi email bhej sakta hai. Is chapter mein hum **AI Agents** banana seekhenge: pehle **Tool Calling** (built-in **Tavily Search** aur custom **Zod** tools), uske baad **`createAgent`** ka quick approach, aur phir **LangGraph** ke zariye poora custom, stateful agent workflow (**State, Nodes, Solid Edges, aur Conditional Edges**) build karna.

---

## 📚 Table of Contents

1. [What is an AI Agent? (LLM vs AI Agent)](#-what-is-an-ai-agent-llm-vs-ai-agent)
2. [How Agentic Loop Works (The Cycle)](#-how-agentic-loop-works-the-cycle)
3. [What are Tools? (Built-in vs Custom Tools)](#-what-are-tools-built-in-vs-custom-tools)
4. [Hands-On Part 1: Built-in Tool (`TavilySearch`) & `createAgent`](#-hands-on-part-1-built-in-tool-tavilysearch--createagent)
5. [Hands-On Part 2: Building Custom Tools with `Zod` Schema](#-hands-on-part-2-building-custom-tools-with-zod-schema)
6. [Understanding the `messages` State Array](#-understanding-the-messages-state-array)
7. [LangChain `createAgent` vs LangGraph (Why LangGraph?)](#-langchain-createagent-vs-langgraph-why-langgraph)
8. [LangGraph's 4 Core Concepts (State, Node, Edge, Conditional Edge)](#-langgraphs-4-core-concepts-state-node-edge-conditional-edge)
9. [Hands-On Part 3: Full Agent Workflow in LangGraph](#-hands-on-part-3-full-agent-workflow-in-langgraph)
10. [⚠️ Common Beginner Mistakes & Debugging Tips](#️-common-beginner-mistakes--debugging-tips)
11. [🎙️ Interview Questions (English + Exact Hinglish)](#️-interview-questions-english--exact-hinglish)
12. [✅ DAY-2 Revision Checklist](#-day-2-revision-checklist)

---

## 🧠 What is an AI Agent? (LLM vs AI Agent)

Ek **AI Agent** ek aisa system hai jo ek LLM ko **brain** ki tarah use karke khud decide karta hai ki user ka goal poora karne ke liye kaunsa action/tool lena hai, us tool ko execute karta hai, result observe karta hai, aur task khatam hone par final answer deta hai.

| Feature | Normal LLM | AI Agent (`LLM + Tools`) |
| :--- | :--- | :--- |
| **Knowledge Source** | Sirf training cutoff tak ka purana data | Training data + **Live Tools / APIs / Databases** |
| **Can Take Actions?** | Nahi — sirf text generate karta hai | Haan — web search, DB query, email send, calculations |
| **Example Prompt** | *"Explain JWT"* | *"Check today's weather in Delhi and email the summary"* |
| **Decision Making** | Single pass (`Prompt → Answer`) | Multi-step loop (`Analyze → Tool → Observe → Answer`) |

---

## 🔄 How Agentic Loop Works (The Cycle)

Jab aap AI Agent ko koi live ya action-based prompt dete hain (e.g., *"What is the current weather in Delhi?"*), toh peeche ye loop chalta hai:

```text
  User Prompt: "What is the current weather in Delhi?"
       │
       ▼
  [1] LLM Analyzes Prompt
       │   Decides: "Mere paas live weather nahi hai → Weather Tool call karna padega"
       ▼
  [2] Tool Selection & Execution
       │   Calls: getWeather({ city: "Delhi" })
       │   Tool returns raw data: "32°C, partly cloudy"
       ▼
  [3] Observation (Result Sent Back to LLM)
       │   LLM receives raw tool result inside a ToolMessage
       ▼
  [4] Final Response Generation
       │   LLM formats clean answer: "The current weather in Delhi is 32°C and partly cloudy."
       ▼
  [5] Stop (Goal Completed)
```

---

## 🛠️ What are Tools? (Built-in vs Custom Tools)

Ek **Tool** simply ek JavaScript function hota hai jise AI Agent external data lane ya koi action perform karne ke liye call kar sakta hai. Tools **2 types** ke hote hain:

1. **Built-in / Third-Party Utility Tools:** Ready-made tools jo platforms provide karte hain — jaise web search ke liye **`TavilySearch`**.
2. **Custom Tools:** Jo hum khud apni application ki zaroorat ke hisaab se likhte hain — jaise database query, calculator, ya Nodemailer se email bhejna.

> 📌 **Zod kyun zaroori hai?** Normal JS function ko *hum* call karte hain aur humein pata hota hai ki parameters kis type ke hain. Tool ko **LLM call karta hai** — isliye hum **`zod`** schema use karke LLM ko batate hain ki har parameter ka naam, description, aur type (`z.number()`, `z.string()`) kya hoga.

---

## 💻 Hands-On Part 1: Built-in Tool (`TavilySearch`) & `createAgent`

### Step 1: Install Packages
```bash
npm install express dotenv langchain @langchain/google-genai @langchain/tavily zod
```

### Step 2: `.env` Setup
```env
PORT=8000
GOOGLE_API_KEY="your_google_api_key"
TAVILY_API_KEY="your_tavily_api_key"
```

### Step 3: Using `TavilySearch` with `createAgent`
```javascript
import express from "express";
import dotenv from "dotenv";
import { createAgent } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { TavilySearch } from "@langchain/tavily";

dotenv.config();

const app = express();
app.use(express.json());

// 1. LLM Model
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
});

// 2. Built-in Web Search Tool
const searchTool = new TavilySearch({
  maxResults: 3,
});

// 3. Create Agent (Model + Tools)
const agent = createAgent({
  model,
  tools: [searchTool],
});

app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    const result = await agent.invoke({
      messages: [{ role: "user", content: prompt }],
    });

    // Last message in state array is always the final AI response
    const lastMessage = result.messages[result.messages.length - 1];
    return res.json({ reply: lastMessage.content });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.listen(8000, () => console.log("Agent running on port 8000"));
```

---

## 🧩 Hands-On Part 2: Building Custom Tools with `Zod` Schema

LangChain ka **`tool()`** helper **3 cheezein** leta hai:
1. **Callback Function:** Actual JavaScript logic jo execute hoga.
2. **Metadata (`name` & `description`):** LLM isi `description` ko padh kar decide karta hai ki ye tool kab call karna hai.
3. **`schema` (via `zod`):** Input parameters ka exact structure aur data type.

> ⚠️ **Rule:** Tool `name` mein spaces nahi hone chahiye — hamesha underscores (`send_email_tool`) ya dots use karein.

```javascript
import { tool } from "langchain";
import { z } from "zod";

// Custom Tool 1: Addition Tool
export const additionTool = tool(
  async ({ a, b }) => {
    return `The addition of ${a} and ${b} is ${a + b}`;
  },
  {
    name: "addition_tool",
    description: "Use this tool to add two numbers together.",
    schema: z.object({
      a: z.number().describe("The first number"),
      b: z.number().describe("The second number"),
    }),
  }
);

// Custom Tool 2: Mock Email Sender Tool
export const emailTool = tool(
  async ({ email, content }) => {
    // Real apps mein yahan Nodemailer / Resend logic aayega
    return `Email sent successfully to ${email} with content: ${content}`;
  },
  {
    name: "email_send_tool",
    description: "Use this tool to send an email to a recipient.",
    schema: z.object({
      email: z.string().describe("Recipient email address"),
      content: z.string().describe("Email body content to send"),
    }),
  }
);
```

---

## 📜 Understanding the `messages` State Array

Jab agent ek tool call karke jawab deta hai, toh `result.messages` array ke andar **4 messages** sequence mein bante hain:

```text
  messages = [
    [0] HumanMessage   → User ka original prompt ("Add 5 and 6")
    [1] AIMessage      → LLM ka decision (contains tool_calls: [{ name: "addition_tool", args: { a: 5, b: 6 } }])
    [2] ToolMessage    → Tool ka raw returned string ("The addition of 5 and 6 is 11")
    [3] AIMessage      → LLM ka final clean answer ("The sum of 5 and 6 is 11.")
  ]
```

Isi wajah se hum hamesha **last element** return karte hain:
```javascript
const finalAnswer = result.messages[result.messages.length - 1].content;
```

---

## ⚖️ LangChain `createAgent` vs LangGraph (Why LangGraph?)

| Feature | LangChain `createAgent` | **LangGraph (`StateGraph`)** |
| :--- | :--- | :--- |
| **Control** | Pre-built black-box loop (workflow customize nahi kar sakte) | **Full control** — har step aur transition khud design karte hain |
| **Custom Routing** | Limited | **Conditional Edges** se dynamic branching (`if/else` routes) |
| **Memory & HITL** | Basic | Built-in Checkpointers & **Human-in-the-Loop (`interrupt`)** |
| **Best For** | Simple quick demos | Production-grade complex AI Agents & multi-step workflows |

---

## 🔷 LangGraph's 4 Core Concepts

LangGraph poore agent workflow ko ek **Graph (Flowchart)** ki tarah define karta hai:

1. **State:** Shared memory object jo poore graph mein har node ko accessible hota hai (e.g., `MessagesAnnotation` for built-in messages array, ya custom `StateSchema`).
2. **Node:** Workflow ka ek single step ya JavaScript function (e.g., `agent` node, `tool_node`). LangGraph mein `START` aur `END` built-in nodes hote hain.
3. **Edge (Solid Line):** Fixed, compulsory connection ek node se doosre node tak (e.g., `START → agent`, aur `tool_node → agent`).
4. **Conditional Edge (Dashed Line):** Dynamic routing jo condition check karke decide karta hai ki next node kaunsa hoga (e.g., agar `tool_calls.length > 0` toh `tool_node`, warna `END`).

```text
  [START]
     │  (solid edge)
     ▼
  [agent] ◄────────────────────┐
     │                         │ (solid edge: tool result wapas agent ko)
     ├── (no tool_calls) ──► [END]
     │
     └── (has tool_calls) ──► [tool_node]
         (conditional edge)
```

---

## 💻 Hands-On Part 3: Full Agent Workflow in LangGraph

### Step 1: Install LangGraph Packages
```bash
npm install @langchain/langgraph @langchain/langgraph-prebuilt
```

### Step 2: Complete LangGraph Agent (`langgraph-agent.js`)
```javascript
import express from "express";
import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {
  StateGraph,
  MessagesAnnotation,
  START,
  END,
} from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { additionTool, emailTool } from "./tools.js";

dotenv.config();

const app = express();
app.use(express.json());

// 1. Define Tools & Bind Them to the LLM
const tools = [additionTool, emailTool];
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
}).bindTools(tools);

// 2. Define Nodes
const agentNode = async (state) => {
  const response = await model.invoke(state.messages);
  return { messages: [response] };
};

const toolNode = new ToolNode(tools);

// 3. Define Conditional Routing Logic
const shouldContinue = (state) => {
  const lastMessage = state.messages[state.messages.length - 1];
  if (lastMessage.tool_calls && lastMessage.tool_calls.length > 0) {
    return "tool_node";
  }
  return END;
};

// 4. Build & Compile the Graph
const graph = new StateGraph(MessagesAnnotation)
  .addNode("agent", agentNode)
  .addNode("tool_node", toolNode)
  .addEdge(START, "agent")
  .addConditionalEdges("agent", shouldContinue)
  .addEdge("tool_node", "agent") // Critical: tool result wapas agent ko bhejo!
  .compile();

// 5. Express Endpoint
app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    const result = await graph.invoke({
      messages: [{ role: "user", content: prompt }],
    });

    const lastMessage = result.messages[result.messages.length - 1];
    return res.json({ reply: lastMessage.content });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.listen(8000, () => console.log("LangGraph Server running on port 8000"));
```

---

## ⚠️ Common Beginner Mistakes & Debugging Tips

| Mistake / Error | Wajah aur Fix |
| :--- | :--- |
| `Invalid function name` error on Gemini | Tool ke `name` mein space (`"addition tool"`) nahi allowed hai — underscore (`"addition_tool"`) use karein. |
| Agent stops at raw `ToolMessage` instead of clean AI text | Graph mein `.addEdge("tool_node", "agent")` edge lagana bhool gaye hain! Tool result wapas agent node ko milna zaroori hai. |
| `shouldContinue` checks wrong message | `state.messages` ek array hai — hamesha **`state.messages[state.messages.length - 1]`** ke `tool_calls` check karein. |
| LLM doesn't pick the right tool | Tool ki `description` aur Zod `.describe()` clear aur specific likhein — LLM usi text se decision leta hai. |

---

## 🎙️ Interview Questions (English + Exact Hinglish)

---

### Q1. What is the difference between a standard LLM and an AI Agent?

**🗣️ English Answer (Natural & Polite):**
"Sure! A standard LLM simply takes a prompt and generates a text response based purely on its pre-trained knowledge—it cannot fetch live data or execute actions. An **AI Agent**, on the other hand, combines an LLM with **tools** inside a loop. It can reason about a user's goal, decide which tool to call (like a web search API, database query, or email service), observe the raw result from that tool, and keep taking steps until the goal is actually completed."

**🇮🇳 Hinglish Answer (Exact Same Meaning):**
"Bilkul! Ek standard LLM bas ek prompt leta hai aur sirf apni purani training knowledge ke basis par text response generate karta hai—wo live data nahi la sakta aur na hi koi action perform kar sakta hai. Doosri taraf, ek **AI Agent** ek LLM ko ek loop ke andar **tools** ke saath jodta hai. Ye user ke goal ke baare mein soch sakta hai, decide karta hai ki kaunsa tool call karna hai (jaise web search API, database query, ya email service), us tool ke raw result ko observe karta hai, aur tab tak steps leta rehta hai jab tak goal poora na ho jaaye."

---

### Q2. Why do we use `Zod` when creating custom tools for an LLM?

**🗣️ English Answer:**
"In regular JavaScript, we call our own functions, so we already know what arguments and types they expect. With AI Agents, the **LLM** is the one deciding when to call the tool and what arguments to pass. By defining a **Zod schema**—along with `.describe()` notes—we give the model a strict contract specifying the exact parameter names, descriptions, and data types (`string`, `number`, etc.), ensuring reliable tool calls without runtime crashes."

**🇮🇳 Hinglish Answer:**
"Normal JavaScript mein hum apne functions khud call karte hain, isliye humein pehle se pata hota hai ki unhe kaunse arguments aur types chahiye. AI Agents mein **LLM** decide karta hai ki tool kab call karna hai aur kya arguments bhejne hain. Ek **Zod schema** define karke—`.describe()` notes ke saath—hum model ko ek strict contract dete hain jisme exact parameter names, descriptions, aur data types (`string`, `number`, etc.) bataye jaate hain, jisse reliable tool calls hote hain aur runtime crashes nahi hote."

---

### Q3. Why would you choose LangGraph over LangChain's built-in `createAgent`?

**🗣️ English Answer:**
"LangChain's `createAgent` is great for quick prototypes because it gives you a pre-built loop where you just pass a model and tools. However, it works like a black box—you can't easily customize the internal steps. **LangGraph** lets us explicitly design our agent as a graph using **State, Nodes, Edges, and Conditional Edges**. That gives us complete control over custom routing, retries, persistent memory checkpointers, and Human-in-the-Loop approvals for production applications."

**🇮🇳 Hinglish Answer:**
"LangChain ka `createAgent` quick prototypes ke liye bahut achha hai kyunki ye ek bana-banaya loop deta hai jisme aap bas model aur tools pass kar dete hain. Lekin ye ek black box ki tarah kaam karta hai—aap iske andar ke steps aasaani se customize nahi kar sakte. **LangGraph** humein apne agent ko **State, Nodes, Edges, aur Conditional Edges** ka use karke ek graph ki tarah khud design karne deta hai. Isse humein production apps ke liye custom routing, retries, persistent memory checkpointers, aur Human-in-the-Loop approvals par poora control milta hai."

---

### Q4. In a LangGraph agent, why do we add an edge from `tool_node` back to `agent`?

**🗣️ English Answer:**
"Because a tool only returns raw data—like a JSON payload or a number—and cannot decide whether the user's overall task is finished. Routing `tool_node` back to the `agent` node lets the LLM observe that tool result inside the shared `messages` state. From there, the LLM can either call another tool if more steps are needed, or synthesize a clean, human-readable final answer and transition to `END`."

**🇮🇳 Hinglish Answer:**
"Kyunki ek tool sirf raw data return karta hai—jaise koi JSON payload ya number—aur wo khud decide nahi kar sakta ki user ka poora kaam khatam hua ya nahi. `tool_node` ko wapas `agent` node se jodne se LLM us tool result ko shared `messages` state ke andar observe kar paata hai. Wahan se LLM ya toh agar zaroorat ho toh koi doosra tool call kar sakta hai, ya phir ek clean, human-readable final answer bana kar `END` par ja sakta hai."

---

## ✅ DAY-2 Revision Checklist

- [ ] Normal LLM vs AI Agent ka core difference interview mein clearly samjha sakte ho
- [ ] `TavilySearch` (built-in) aur Custom Tools (`tool()` + `Zod` schema) dono bana sakte ho
- [ ] `result.messages` array ke 4 elements (`Human → AI tool_calls → Tool → Final AI`) clear hain
- [ ] `createAgent` aur **LangGraph** (`StateGraph`, Nodes, Edges, Conditional Edges) ka difference pata hai
- [ ] `.bindTools()`, `ToolNode`, `shouldContinue`, aur `tool_node → agent` loop khud code kar sakte ho

---

⭐ **Next Chapter:** [`DAY-3 (memory-and-hitl)/README.md`](../DAY-3%20(memory-and-hitl)/README.md) — *Short-Term vs Long-Term Memory (`MemorySaver` & MongoDB Checkpointer), Custom `StateSchema` & Human-in-the-Loop (`interrupt` & `Command`)!*