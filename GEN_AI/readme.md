# 🤖 Complete Agentic AI Mastery — 5-Day Zero-to-Advanced Guide (JavaScript / Node.js)

Ye repository **Generative AI se lekar Advanced Agentic AI Engineering** tak ka complete, structured 5-Day roadmap hai. Har chapter ko bilkul scratch se is tarah design kiya gaya hai ki koi bhi JavaScript / Node.js developer bina kisi prior AI/ML background ke concepts ko deeply samajh sake, real Express.js APIs build kar sake, aur technical interviews ke liye taiyar ho sake.

---

## 🎯 Is Repository Mein Kya Seekhenge?

* **DAY-1 — AI, GenAI & LLM Foundations + LangChain.js:** AI vs GenAI, Large Language Models (LLMs), Tokenization, Context & Context Window, Gemini SDK vs LangChain.js integration, Streaming responses, Parameters (`temperature`, `maxOutputTokens`), aur Message Roles (`System` vs `Human`).
* **DAY-2 — AI Agents, Tool Calling & LangGraph:** AI Agents vs simple LLMs, Built-in Tools (**Tavily Search**) & Custom Tools with **Zod** schema validation, `createAgent` vs **LangGraph** (Custom State, Nodes, Edges, aur Conditional Edges).
* **DAY-3 — Agent Memory & Human-in-the-Loop (HITL):** Short-Term vs Long-Term Memory, Checkpointers (`MemorySaver` & **MongoDB Checkpointer** with `thread_id`), aur **Human-in-the-Loop** workflows (`interrupt` & `Command` for sensitive actions).
* **DAY-4 — RAG (Retrieval-Augmented Generation) & Vector Databases:** Why RAG solves Context Window & Cost limits, Document Chunking & Overlap, Vector Embeddings, **Qdrant Cloud Vector DB**, Similarity Search, aur Express RAG API.
* **DAY-5 — Model Context Protocol (MCP):** MCP Architecture (**Host, Client, Server**), Tools, Resources, Prompts, `stdio` Transport, aur apna khud ka **MCP Server + MCP Client** build karna.

---

## 🗺️ 5-Day Agentic AI Course Roadmap

| Day / Chapter | Folder & Guide | Core Topics Covered |
| :--- | :--- | :--- |
| **DAY-1** | [`DAY-1 (genai-and-llm-internals)/README.md`](./DAY-1%20(genai-and-llm-internals)/README.md) | AI vs GenAI, LLMs, Tokenization & Detokenization, Context vs Context Window, Running Models (`Ollama` Local, Cloud, Hosted APIs), Express + Gemini SDK & LangChain.js, Streaming (`for await`), Temperature & Max Tokens, Message Roles (`System`, `Human`) |
| **DAY-2** | [`DAY-2 (ai-agents-and-langgraph)/README.md`](./DAY-2%20(ai-agents-and-langgraph)/README.md) | What is an AI Agent, Tool Calling (Built-in `TavilySearch` + Custom Tools with `Zod`), `createAgent` vs **LangGraph** (`StateGraph`, Nodes, Solid & Conditional Edges, `bindTools`, `ToolNode`) |
| **DAY-3** | [`DAY-3 (memory-and-hitl)/README.md`](./DAY-3%20(memory-and-hitl)/README.md) | Short-Term Memory (Thread-level) vs Long-Term Memory (Cross-session), Checkpointers (`MemorySaver` & `MongoDBSaver`), Custom `StateSchema`, **Human-in-the-Loop (HITL)** using `interrupt()` & `Command({ resume })` |
| **DAY-4** | [`DAY-4 (rag-embeddings-and-vectordb)/README.md`](./DAY-4%20(rag-embeddings-and-vectordb)/README.md) | Retrieval-Augmented Generation (RAG), PDF Parsing (`pdf-parse`), Chunking (`RecursiveCharacterTextSplitter`, `chunkSize` & `chunkOverlap`), Vector Embeddings, **Qdrant Cloud Vector DB**, Similarity Search & Context-Grounded Express API |
| **DAY-5** | [`DAY-5 (mcp-server-and-client)/README.md`](./DAY-5%20(mcp-server-and-client)/README.md) | Model Context Protocol (MCP) Architecture (MCP Host, MCP Client, MCP Server), Tools/Resources/Prompts, Transport Layers (`stdio` vs Streamable HTTP), Building Custom MCP Server & Client in Node.js |

---

## 🏗️ Complete Agentic AI Architecture (Big Picture)

```text
  User Prompt (POST /chat)
       │
       ▼
  ┌──────────────────────────────────────────────────────────┐
  │ LangGraph Agent Workflow (with Checkpointer Memory)      │
  │                                                          │
  │  [START] ──► [Agent Node (LLM)] ──► Needs Tool / Action? │
  │                    ▲                  │            │     │
  │                    │            (Yes) │       (No) │     │
  │                    │                  ▼            ▼     │
  │             [Tool / HITL Node]   [interrupt()]   [END]   │
  │             (MCP / Tavily / RAG)   (Approval)            │
  └──────────────────────────────────────────────────────────┘
```

---

## 📂 Recommended Folder Structure

*(Tip: Uniformity ke liye saare folders mein consistent spacing rakhein aur root file ka naam `README.md` rakhein)*

```text
GEN_AI/
├── README.md                                  # 👈 Master 5-Day Agentic AI Roadmap
├── DAY-1 (genai-and-llm-internals)/
│   ├── README.md
│   └── code/
├── DAY-2 (ai-agents-and-langgraph)/
│   ├── README.md
│   └── code/
├── DAY-3 (memory-and-hitl)/
│   ├── README.md
│   └── code/
├── DAY-4 (rag-embeddings-and-vectordb)/
│   ├── README.md
│   └── code/
└── DAY-5 (mcp-server-and-client)/
    ├── README.md
    └── code/
```

---

## 🛠️ Tech Stack & Prerequisites

### Prerequisites
* **JavaScript (ES6+):** `async/await`, `Promises`, `for await...of` loops, ES Modules (`import/export`), Array methods (`.map()`, `.join()`)
* **Node.js & Express Basics:** REST APIs (`POST`), `express.json()`, `.env` configuration (`dotenv`)

### Core Packages Used Across 5 Days
* **AI & Orchestration:** `langchain`, `@langchain/core`, `@langchain/langgraph`, `@langchain/langgraph-prebuilt`
* **LLM Providers:** `@google/genai`, `@langchain/google-genai`, `@langchain/groq`
* **Tools & Validation:** `@langchain/tavily`, `zod`
* **Memory & Databases:** `mongodb`, `@langchain/langgraph-checkpoint-mongodb`
* **RAG & Vector Store:** `@langchain/qdrant`, `@langchain/textsplitters`, `pdf-parse`
* **Model Context Protocol:** `@modelcontextprotocol/sdk`

---

## 🚀 Kaise Padhein?

1. **DAY-1** se shuru karein aur har concept ke peeche ka mental model samjhein.
2. Har chapter ke code ko apne local Express server par chala kar **Thunder Client** ya **Postman** se test karein.
3. Har `README.md` ke end mein diye gaye **Interview Questions (English + Exact Hinglish)** aur **Revision Checklist** se apni taiyari lock karein.

---

⭐ **Happy Learning & Building Agentic AI!**