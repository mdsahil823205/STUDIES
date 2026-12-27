# 🔌 DAY-5: Model Context Protocol (MCP) — Server & Client in Node.js

DAY-2 se DAY-4 tak humne **Tools, LangGraph, Memory, HITL, aur RAG** banana seekha — lekin ek practical problem abhi bhi baaki thi: **jo tools hum ek project mein banate hain, wo usi app tak limited reh jaate hain.** Agar aapko dusre AI app mein wahi Weather, Calculator, ya Database tool chahiye, toh aapko wahi code copy-paste karke dubara bind karna padta hai. Is chapter mein hum **Model Context Protocol (MCP)** samjhenge — **MCP Host, MCP Client, MCP Server, Tools/Resources/Prompts, aur Transport Layers (`stdio` vs Streamable HTTP)** — aur Node.js mein apna khud ka **MCP Server + MCP Client** scratch se build karenge.

---

## 📚 Table of Contents

1. [Why Do We Need MCP? (The Problem Without MCP)](#-why-do-we-need-mcp-the-problem-without-mcp)
2. [What is MCP? (Model Context Protocol)](#-what-is-mcp-model-context-protocol)
3. [The 3 Core Components (Host, Client, Server)](#-the-3-core-components-host-client-server)
4. [What Can an MCP Server Expose? (Tools, Resources, Prompts)](#-what-can-an-mcp-server-expose-tools-resources-prompts)
5. [Transport Layers: `stdio` vs Streamable HTTP](#-transport-layers-stdio-vs-streamable-http)
6. [Hands-On Part 1: Building Your MCP Server (`server.js`)](#-hands-on-part-1-building-your-mcp-server-serverjs)
7. [Hands-On Part 2: Building Your MCP Client + Express API (`client.js`)](#-hands-on-part-2-building-your-mcp-client--express-api-clientjs)
8. [Testing the Complete Flow (`POST /chat`)](#-testing-the-complete-flow-post-chat)
9. [⚠️ Common Beginner Mistakes & Debugging Tips](#️-common-beginner-mistakes--debugging-tips)
10. [🎙️ Interview Questions (English + Exact Hinglish)](#️-interview-questions-english--exact-hinglish)
11. [✅ DAY-5 Revision Checklist](#-day-5-revision-checklist)

---

## 🤔 Why Do We Need MCP? (The Problem Without MCP)

Normal AI apps mein agar aapko MongoDB, Weather API, File System, aur GitHub ke saath interact karna hai, toh har app ke andar alag-alag custom integration code aur tools likhne padte hain.

* **Without MCP:** Har AI app ke liye same tools ko baar-baar rewrite ya copy-paste karna padta hai (tightly coupled architecture).
* **With MCP:** Aap tools ko **ek baar** ek standalone **MCP Server** mein banate ho — aur phir koi bhi MCP-compatible AI app (aapka Express app, Claude Desktop, VS Code, etc.) us server se connect hokar un tools ko reuse kar sakta hai!

> 💡 **Simple Analogy:** MCP ko AI apps ke liye **USB-C port** samjho — jaise ek standard USB-C cable se aap phone, laptop, ya monitor kisi ko bhi connect kar sakte ho, waise hi MCP ek standard protocol deta hai jisse koi bhi AI model kisi bhi external tool/data source se connect ho sakta hai.

---

## 🔌 What is MCP? (Model Context Protocol)

**MCP (Model Context Protocol)** ek open-source standard protocol hai (created by **Anthropic**) jo define karta hai ki AI applications external **tools, data sources, aur services** ke saath standardized tareeke se kaise communicate karengi.

* MCP automatically har REST API ko magical tareeke se compatible nahi bana deta — humein ek **MCP Server** banana padta hai jo MCP protocol implement karta hai, aur ek **MCP Client** jo usse connect hota hai.

---

## 🏗️ The 3 Core Components (Host, Client, Server)

```text
  ┌─────────────────────────────────────────────────────────┐
  │ MCP HOST (Your AI Application / Express App / Claude)   │
  │                                                         │
  │   ┌───────────────┐          ┌────────────────────┐     │
  │   │   LLM Brain   │ ◄──────► │     MCP CLIENT     │     │
  │   │ (Groq/Gemini) │          │ (Manages connection│     │
  │   └───────────────┘          │   & tool calls)    │     │
  │                              └─────────┬──────────┘     │
  └────────────────────────────────────────┼────────────────┘
                                           │
                          Transport: stdio / Streamable HTTP
                                           │
                                           ▼
                        ┌──────────────────────────────────┐
                        │           MCP SERVER             │
                        │  • Tools (add, email, db_query)  │
                        │  • Resources (files, docs)       │
                        │  • Prompts (reusable templates)  │
                        └──────────────────────────────────┘
```

| Component | Role | Example |
| :--- | :--- | :--- |
| **MCP Host** | Wo main AI application jahan user interact karta hai | Aapka Node.js/Express AI app, Claude Desktop, Cursor |
| **MCP Client** | Host ke andar ka connector jo MCP Server se connection establish karta hai aur messages/tool calls exchange karta hai | `@modelcontextprotocol/sdk/client` instance |
| **MCP Server** | Standalone server jo reusable tools, resources, aur prompts expose karta hai | Aapka `server.js` (e.g., Calculator / GitHub / DB MCP Server) |

---

## 🧰 What Can an MCP Server Expose?

1. **Tools (Actions):** Functions jo AI call karke koi action perform kar sakta hai (e.g., `addition_tool`, `send_email`, `query_database`).
2. **Resources (Data Context):** Read-only data sources jo model ko context dete hain (e.g., file contents, documentation, logs).
3. **Prompts (Reusable Templates):** Pre-built prompt templates jinhe alag-alag AI apps reuse kar sakte hain (e.g., *"Code Review Prompt"*).

---

## 🚚 Transport Layers: `stdio` vs Streamable HTTP

MCP Client aur MCP Server aapas mein **2 main transport mechanisms** se baat karte hain:

| Transport | Kab Use Karein? | Kaise Kaam Karta Hai? |
| :--- | :--- | :--- |
| **`stdio`** | **Local machine** par jab Client aur Server dono ek hi computer par hon | Standard Input/Output pipes ke zariye child process mein direct communication |
| **Streamable HTTP** | **Remote / Cloud** par jab MCP Server kisi separate cloud URL par hosted ho | HTTP / SSE requests ke zariye network par communication |

---

## 💻 Hands-On Part 1: Building Your MCP Server (`server.js`)

### Step 1: Project Setup
```bash
npm init -y
npm install @modelcontextprotocol/sdk zod express dotenv @langchain/groq
npm install -D nodemon
```

`package.json` mein `"type": "module"` aur scripts add karein:
```json
{
  "type": "module",
  "scripts": {
    "server": "node server.js",
    "client": "nodemon client.js"
  }
}
```

`.env` file banayein:
```env
PORT=8000
GROQ_API_KEY="your_groq_api_key"
```

### Step 2: Create the Calculator MCP Server (`server.js`)
Ye server `stdio` transport par chalega aur ek reusable **`addition_tool`** expose karega:

```javascript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// 1. Initialize MCP Server
const server = new McpServer({
  name: "calculator-server",
  version: "1.0.0",
});

// 2. Register a Reusable Tool with Zod Input Schema
server.registerTool(
  "addition_tool",
  {
    description: "Use this tool for adding two numbers",
    inputSchema: {
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    },
  },
  async ({ a, b }) => {
    return {
      content: [
        {
          type: "text",
          text: `Sum using this MCP tool is ${a} + ${b} = ${a + b}`,
        },
      ],
    };
  }
);

// 3. Connect Server via stdio Transport
const transport = new StdioServerTransport();
await server.connect(transport);
```

> ⚠️ **Important Tip:** `stdio` MCP Server ke andar `console.log()` use na karein — kyunki `stdout` JSON-RPC protocol messages ke liye reserve hota hai! Debugging ke liye `console.error()` use karein.

---

## 💻 Hands-On Part 2: Building Your MCP Client + Express API (`client.js`)

Ye file hamara **MCP Host + MCP Client** hai: ye `server.js` se connect hogi, available tools fetch karegi (`client.listTools()`), unhe Groq LLM ke saath bind karegi, aur zaroorat padne par `client.callTool()` execute karegi!

```javascript
import express from "express";
import dotenv from "dotenv";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ChatGroq } from "@langchain/groq";

dotenv.config();

const app = express();
app.use(express.json());

// 1. LLM Model (Groq)
const ai = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
});

// 2. Initialize MCP Client
const client = new Client({
  name: "express-mcp-client",
  version: "1.0.0",
});

async function start() {
  // Connect to local MCP Server via stdio
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ["server.js"],
  });

  await client.connect(transport);

  // Fetch all tools exposed by the MCP Server
  const { tools } = await client.listTools();
  console.log("Connected MCP Tools:", tools.map((t) => t.name));

  // Map MCP tools into LangChain/OpenAI-compatible tool format & bind to LLM
  const formattedTools = tools.map((t) => ({
    type: "function",
    function: {
      name: t.name,
      description: t.description,
      parameters: t.inputSchema,
    },
  }));

  const modelWithTools = ai.bindTools(formattedTools);

  // Express Endpoint
  app.post("/chat", async (req, res) => {
    try {
      const { prompt } = req.body;

      // Step A: Ask LLM (it decides whether to call an MCP tool)
      const response = await modelWithTools.invoke([
        { role: "human", content: prompt },
      ]);

      // Step B: If LLM requested a tool call, execute it on the MCP Server
      if (response.tool_calls && response.tool_calls.length > 0) {
        const selectedTool = response.tool_calls[0];

        const result = await client.callTool({
          name: selectedTool.name,
          arguments: selectedTool.args,
        });

        return res.json({
          reply: result.content[0].text,
        });
      }

      // Step C: Otherwise return direct LLM response
      return res.json({ reply: response.content });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  });

  const PORT = process.env.PORT || 8000;
  app.listen(PORT, () => console.log(`MCP Host Server running on port ${PORT}`));
}

start().catch(console.error);
```

---

## 🧪 Testing the Complete Flow (`POST /chat`)

Sirf client run karein — `StdioClientTransport` automatically `server.js` ko child process mein launch kar dega:
```bash
npm run client
```

### 1. Normal Greeting (No MCP Tool Needed)
**`POST http://localhost:8000/chat`**
```json
{
  "prompt": "Hello"
}
```
Response: `"Hello! How can I assist you today?"`

### 2. Calculation Request (Calls MCP Server Tool!)
**`POST http://localhost:8000/chat`**
```json
{
  "prompt": "Add 5 and 7"
}
```
Response: `"Sum using this MCP tool is 5 + 7 = 12"`

---

## ⚠️ Common Beginner Mistakes & Debugging Tips

| Mistake / Error | Wajah aur Fix |
| :--- | :--- |
| `Invalid input / protocol error` on `connect()` | `McpServer` aur `Client` dono ke constructor mein `title` ke bajaye **`name`** aur `version` pass karna zaroori hai. |
| `stdio` connection hangs or crashes | MCP `server.js` mein `console.log()` mat lagayein — stdout protocol data ke liye reserved hota hai. Debug logs ke liye `console.error()` use karein. |
| `Cannot access 'result' before initialization` | Variable shadowing se bachein — LLM response ke liye `response` aur `client.callTool()` output ke liye `result` alag naam rakhein. |
| Tools not picked by LLM | `client.listTools()` ke `t.inputSchema` ko properly `function.parameters` format mein map karke `ai.bindTools()` mein pass karein. |

---

## 🎙️ Interview Questions (English + Exact Hinglish)

---

### Q1. What is MCP (Model Context Protocol), and what problem does it solve?

**🗣️ English Answer (Natural & Polite):**
"Sure! MCP stands for **Model Context Protocol**, an open-source standard created by Anthropic for connecting AI applications to external tools, data sources, and services. Without MCP, every time you build a new AI app, you have to rewrite or copy-paste tool integrations like database queries, web search, or file access directly inside that app. With MCP, you build those capabilities **once** inside a standalone MCP server, and any MCP-compatible host or AI app can connect to it and reuse those tools cleanly."

**🇮🇳 Hinglish Answer (Exact Same Meaning):**
"Bilkul! MCP ka matlab hai **Model Context Protocol**, jo Anthropic dwara banaya gaya ek open-source standard hai AI applications ko external tools, data sources, aur services se connect karne ke liye. Bina MCP ke, har baar jab aap koi naya AI app banate ho, toh aapko database queries, web search, ya file access jaise tools us app ke andar baar-baar rewrite ya copy-paste karne padte hain. MCP ke saath, aap un capabilities ko **ek baar** ek standalone MCP server mein banate ho, aur koi bhi MCP-compatible host ya AI app usse connect hokar un tools ko cleanly reuse kar sakta hai."

---

### Q2. Can you explain the difference between an MCP Host, an MCP Client, and an MCP Server?

**🗣️ English Answer:**
"Yes! The **MCP Host** is the main AI application that the user interacts with—such as Claude Desktop, VS Code, or your own Express.js AI backend. Inside that host sits the **MCP Client**, which is the connector responsible for establishing the session with the server, listing available tools, and passing messages back and forth. Finally, the **MCP Server** is the separate process or remote service that actually exposes the reusable **tools, resources, and prompts**."

**🇮🇳 Hinglish Answer:**
"Haan! **MCP Host** wo main AI application hoti hai jiske saath user interact karta hai—jaise Claude Desktop, VS Code, ya aapka apna Express.js AI backend. Us host ke andar **MCP Client** hota hai, jo server ke saath session connect karne, available tools list karne, aur messages exchange karne ki zimmedari leta hai. Aakhir mein, **MCP Server** wo alag process ya remote service hoti hai jo asal mein reusable **tools, resources, aur prompts** expose karti hai."

---

### Q3. What is the difference between `stdio` and Streamable HTTP transports in MCP?

**🗣️ English Answer:**
"`stdio` transport is used for **local communication** when both the MCP client and server live on the same machine—the client spawns the server as a child process and exchanges JSON-RPC messages over standard input and output streams. **Streamable HTTP** is used for **remote or cloud deployments**, where the MCP server is hosted on a separate URL and clients communicate with it over HTTP."

**🇮🇳 Hinglish Answer:**
"`stdio` transport **local communication** ke liye use hota hai jab MCP client aur server dono ek hi machine par hon—client server ko ek child process ke roop mein chalata hai aur standard input/output streams par JSON-RPC messages exchange karta hai. **Streamable HTTP** **remote ya cloud deployments** ke liye use hota hai, jahan MCP server kisi alag URL par hosted hota hai aur clients uske saath HTTP par communicate karte hain."

---

### Q4. Besides Tools, what else can an MCP Server provide?

**🗣️ English Answer:**
"Apart from **Tools**—which are executable functions the AI calls to perform actions—an MCP server can also expose **Resources** and **Prompts**. **Resources** provide read-only data context like file contents or documentation, while **Prompts** expose reusable prompt templates (like a standard code-review template) that different AI hosts can pull in and reuse consistently."

**🇮🇳 Hinglish Answer:**
"**Tools** ke alawa—jo executable functions hote hain jinhe AI koi action karne ke liye call karta hai—ek MCP server **Resources** aur **Prompts** bhi expose kar sakta hai. **Resources** read-only data context dete hain jaise file contents ya documentation, jabki **Prompts** reusable prompt templates (jaise ek standard code-review template) expose karte hain jinhe alag-alag AI hosts consistently pull karke reuse kar sakte hain."

---

## ✅ DAY-5 Revision Checklist

- [ ] Bina MCP vs MCP ke saath architecture ka difference clearly samjha sakte ho
- [ ] **MCP Host**, **MCP Client**, aur **MCP Server** ka exact role clear hai
- [ ] **Tools**, **Resources**, aur **Prompts** mein kya fark hai, pata hai
- [ ] **`stdio`** (local) vs **Streamable HTTP** (remote/cloud) transport kab use hota hai, clear hai
- [ ] `server.js` (`registerTool` + Zod + `StdioServerTransport`) aur `client.js` (`listTools` + `bindTools` + `callTool`) khud code kar sakte ho

---

## 🎉 5-Day Agentic AI Series Complete!

Aapne **DAY-1 (LLMs & LangChain)** → **DAY-2 (AI Agents & LangGraph)** → **DAY-3 (Memory & HITL)** → **DAY-4 (RAG & Qdrant Vector DB)** → **DAY-5 (MCP Server & Client)** poora zero se advanced tak complete kar liya hai! Ab aap in sabhi concepts ko combine karke ek full-stack production Agentic AI project build karne ke liye ready hain.