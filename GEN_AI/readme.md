# 🤖 Generative AI & RAG Mastery — Complete Beginner to Production Guide (Node.js + LangChain)

Ye repository **Generative AI (GenAI)** ko bilkul **zero se lekar ek real-world RAG (Retrieval-Augmented Generation) project** tak step-by-step aur beginner-friendly language mein cover karti hai. Har chapter ko is tarah structure kiya gaya hai ki koi bhi beginner bina kisi prior AI/ML background ke concepts ko deeply samajh sake aur technical interviews ke liye bhi taiyar ho sake.

> 📺 **Course Reference:** [Generative AI Full Course for Beginners — Sheryians Coding School](https://www.youtube.com/watch?v=DN6pcIoW1qA)

---

## 🎯 Is Repository Mein Kya Seekhenge?

* **GenAI & LLM Foundations:** Generative AI kya hai, Large Language Models (LLMs) aur unke underlying models kaise kaam karte hain.
* **Under-the-Hood Mechanics:** Tokenization, Transformer architecture, Sampling, aur Probability prediction ka complete internal flow.
* **Running Models:** Local machines par **Ollama** chalana vs Cloud hosting vs **Inference APIs (Groq)**.
* **Node.js + LangChain Integration:** JavaScript/Node.js mein LangChain framework ke zariye LLM calls (`.invoke()`), CLI interactive chat loops, aur real-time `.stream()` responses banana.
* **Prompt Engineering & Optimization:** System vs User roles, Tokens calculation, Context Window limits, aur `Temperature` / `Top-P` / `Top-K` parameters.
* **RAG, Embeddings & Vector Databases:** Private/updated documents par AI ko ground karna, Text Chunking, Vector Embeddings, aur **Pinecone Vector DB** setup.
* **Capstone Project:** Ek complete **Company HR Policy Assistant (RAG Bot)** jo PDF documents ko padh kar accurate answers deta hai.

---

## 🗺️ Chapter-Wise Course Roadmap

Har chapter ke folder mein dedicated **`README.md`** notes, diagrams, working code snippets, aur **Interview Q&A (English + Hinglish)** diye gaye hain:

| Chapter | Folder / File | Video Timestamp | Topics Covered |
| :--- | :--- | :--- | :--- |
| **Chapter 1** | [`01-genai-and-llms/`](./01-genai-and-llms/README.md) | `00:02:45 – 00:14:12` | What is GenAI, Next-Token Prediction, Neural Networks, Parameters (27B vs 120B), LLM Platform vs Model, LLM Arena |
| **Chapter 2** | [`02-llm-internals-pipeline/`](./02-llm-internals-pipeline/README.md) | `00:14:13 – 00:20:22` | 5-Step BTS Pipeline: Tokenization, Transformer Pattern Matching, Sampling, Probability Selection & Appending |
| **Chapter 3** | [`03-running-llms-ollama-cloud-api/`](./03-running-llms-ollama-cloud-api/README.md) | `00:20:23 – 00:31:54` | 3 Ways to Use LLMs: Local (`Ollama`), Cloud Hosting (`AWS`/`GCP`/`Azure`), Inference APIs (`Groq`, `Gemini`) |
| **Chapter 4** | [`04-nodejs-langchain-streaming/`](./04-nodejs-langchain-streaming/README.md) | `00:31:55 – 01:05:45` | LangChain Basics, `@langchain/groq`, `.invoke()`, Interactive CLI Loop (`readline/promises`), `.stream()`, Statelessness (No Memory) |
| **Chapter 5** | [`05-prompt-engineering/`](./05-prompt-engineering/README.md) | `01:05:46 – 01:10:52` | Request vs Structured Prompt, Role Prompting (`System` & `User`), Output Formatting & Constraints |
| **Chapter 6** | [`06-tokens-context-window-params/`](./06-tokens-context-window-params/README.md) | `01:10:53 – 01:30:55` | Sub-word Tokenization, Token-to-Word Ratio, Context Window Limits, Memory Flushing, `Temperature`, `Top-P`, `Top-K` |
| **Chapter 7** | [`07-rag-embeddings-vectordb/`](./07-rag-embeddings-vectordb/README.md) | `01:30:56 – 01:55:37` | Why RAG, Retrieval-Augmented-Generation Architecture, Chunking, Vector Embeddings, Cosine Similarity & Vector Databases |
| **Chapter 8** | [`08-end-to-end-rag-project/`](./08-end-to-end-rag-project/README.md) | `01:55:38 – 02:51:26` | Full RAG Pipeline in Node.js: `PDFLoader`, `RecursiveCharacterTextSplitter`, `PineconeStore`, `similaritySearch` & Grounded Prompts |

---

## 🏗️ End-to-End RAG Architecture (Jo Hum Build Karenge)

```text
  [1] PDF / Document
         │
         ▼
  [2] Text Splitter (Chunks: size 500, overlap 100)
         │
         ▼
  [3] Embedding Model (multilingual-e5-large → 1024-dim Vectors)
         │
         ▼
  [4] Pinecone Vector Database (Stored inside Index + Namespace)
         │
         ▼  (User asks a question)
  [5] Similarity Search (Top-K relevant chunks retrieved)
         │
         ▼
  [6] Augmented Prompt (Retrieved Context + User Question) ──► Groq LLM ──► Accurate Grounded Answer!
```

---

## 🛠️ Tech Stack & Prerequisites

### Prerequisites
* **JavaScript (ES6+):** `async/await`, `Promises`, ES Modules (`import/export`), Array methods (`.map()`, `.join()`)
* **Node.js Basics:** `npm init`, `.env` configuration (`dotenv`), terminal commands

### Tools & Libraries Used
* **Runtime:** Node.js (v20+ / v22+ recommended)
* **AI Orchestration:** `langchain`, `@langchain/core`, `@langchain/community`, `@langchain/textsplitters`
* **LLM Inference Provider:** Groq Cloud (`@langchain/groq`)
* **Vector Database:** Pinecone (`@pinecone-database/pinecone`, `@langchain/pinecone`)
* **Document Parsing:** `pdf-parse`

---

## 📂 Repository Folder Structure

```text
GENAI/
├── README.md                                  # 👈 Aap abhi yahan hain (Master Roadmap)
├── 01-genai-and-llms/
│   └── README.md
├── 02-llm-internals-pipeline/
│   └── README.md
├── 03-running-llms-ollama-cloud-api/
│   └── README.md
├── 04-nodejs-langchain-streaming/
│   ├── README.md
│   └── code/
├── 05-prompt-engineering/
│   └── README.md
├── 06-tokens-context-window-params/
│   └── README.md
├── 07-rag-embeddings-vectordb/
│   └── README.md
└── 08-end-to-end-rag-project/
    ├── README.md
    └── code/
```

---

## 🚀 Kaise Padhein? (How to Use This Repo)

1. **Chapter 1** se sequentially shuru karein — har concept aage aane wale chapters ka base banata hai.
2. Har chapter ke code examples ko apne local machine par run karke dekhein.
3. Har `README.md` ke end mein diye gaye **Interview Questions (English + Hinglish)** aur **Revision Checklist** ko zaroor solve karein.

---

⭐ **Happy Learning & Building with GenAI!**