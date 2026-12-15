# 🤖 Generative AI & RAG Mastery — 5-Day Complete Guide (Node.js + LangChain)

Ye repository **Generative AI (GenAI)** ko bilkul **zero se lekar ek real-world RAG (Retrieval-Augmented Generation) project** tak 5 structured days/chapters mein cover karti hai. Har chapter ko is tarah banaya gaya hai ki koi bhi beginner bina kisi prior AI/ML background ke concepts ko deeply samajh sake aur technical interviews ke liye bhi taiyar ho sake.

> 📺 **Course Reference:** [Generative AI Full Course for Beginners — Sheryians Coding School](https://www.youtube.com/watch?v=DN6pcIoW1qA)

---

## 🎯 Is Repository Mein Kya Seekhenge?

- **DAY-1 — GenAI & LLM Internals:** Generative AI kya hai, Large Language Models (LLMs), Neural Networks, Parameters, aur Tokenization → Transformer → Sampling pipeline.
- **DAY-2 — Running LLMs & Node.js Integration:** Local (`Ollama`), Cloud Hosting (`AWS`/`GCP`/`Azure`), aur Inference APIs (`Groq`), plus Node.js + LangChain setup (`.invoke()`, CLI chat loop, `.stream()`, aur Statelessness).
- **DAY-3 — Prompt Engineering, Tokens & Context Window:** System vs User roles, Sub-word Tokenization, Pricing, Context Window limits, Memory flushing, aur `Temperature` / `Top-P` / `Top-K`.
- **DAY-4 — RAG, Embeddings & Vector Databases:** Private/updated data par AI ko ground karna, Chunking, Vector Embeddings (`1024` dimensions), Cosine Similarity, aur **Pinecone Vector DB**.
- **DAY-5 — Capstone RAG Project (`NovaByte HR Bot`):** Complete end-to-end Node.js app jo PDF documents (`PDFLoader`, `RecursiveCharacterTextSplitter`) ko ingest karke accurate, context-grounded answers deta hai.

---

## 🗺️ 5-Day Course Roadmap

| Day / Chapter | Folder / File | Video Timestamp | Core Topics Covered |
| :--- | :--- | :--- | :--- |
| **DAY-1** | [`DAY-1 (genai-and-llm-internals)`](./DAY-1%20(genai-and-llm-internals)/readme.md) | `00:02:45 – 00:20:22` | What is GenAI, Next-Token Prediction, Neural Networks, Parameters (27B vs 120B), LLM Platform vs Model, 5-Step BTS Pipeline (Tokenization, Transformer, Sampling, Probability, Appending) |
| **DAY-2** | [`DAY-2 (running-llms-and-langchain)`](./DAY-2%20(running-llms-and-langchain)/readme.md) | `00:20:23 – 01:05:45` | 3 Ways to Run LLMs (Local `Ollama`, Cloud Hosting, `Groq` API), Node.js + LangChain Setup, `.invoke()`, Interactive CLI Loop (`readline/promises`), `.stream()`, Why LLMs Have No Memory |
| **DAY-3** | [`DAY-3 (prompt-engineering-and-tokens)`](./DAY-3%20(prompt-engineering-and-tokens)/readme.md) | `01:05:46 – 01:30:55` | Request vs Structured Prompt, Role Prompting (`System` & `User`), Sub-word Tokenization, Token-to-Word Ratio, Context Window Limits, Memory Flushing, `Temperature`, `Top-P`, `Top-K` |
| **DAY-4** | [`DAY-4 (rag-embeddings-and-vectordb)`](./DAY-4%20(rag-embeddings-and-vectordb)/readme.md) | `01:30:56 – 01:55:37` | Why RAG (Confidential & Live Data), Retrieval-Augmented-Generation Flow, Text Chunking, Vector Embeddings, Cosine Similarity & Vector Databases (`Pinecone`) |
| **DAY-5** | [`DAY-5 (end-to-end-rag-project)`](./DAY-5%20(end-to-end-rag-project)/readme.md) | `01:55:38 – 02:51:26` | Full RAG Project (`NovaByte HR Policy Bot`): Pinecone Index Setup, `PDFLoader`, `RecursiveCharacterTextSplitter`, `PineconeStore`, `similaritySearch` & Grounded Prompts |

---

## 🏗️ End-to-End RAG Architecture (Capstone Flow)

```text
  [1] Company Policy PDF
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
  [6] Augmented Prompt (Retrieved Context + User Question) ──► Groq LLM ──► Grounded Answer!
```

---

## 📂 Repository Folder Structure

```text
GEN_AI/
├── README.md                                  # 👈 Master 5-Day Roadmap
├── DAY-1 (genai-and-llm-internals)/
│   └── README.md
├── DAY-2 (running-llms-and-langchain)/
│   ├── README.md
│   └── code/
│       └── index.js
├── DAY-3 (prompt-engineering-and-tokens)/
│   └── README.md
├── DAY-4 (rag-embeddings-and-vectordb)/
│   └── README.md
└── DAY-5 (end-to-end-rag-project)/
    ├── README.md
    └── code/
        ├── data/
        ├── src/
        │   ├── llm.js
        │   ├── pinecone.js
        │   ├── ingest.js
        │   └── ask.js
        └── server.js
```

---

## 🛠️ Tech Stack & Prerequisites

- **Prerequisites:** JavaScript ES6+ (`async/await`, `Promises`, ES Modules `import/export`, `.map()`, `.join()`), Node.js basics (`npm init`, `.env`)
- **Runtime:** Node.js (v20+ / v22+ recommended)
- **AI Framework:** `langchain`, `@langchain/core`, `@langchain/community`, `@langchain/textsplitters`
- **LLM Provider:** Groq Cloud (`@langchain/groq`)
- **Vector Database:** Pinecone (`@pinecone-database/pinecone`, `@langchain/pinecone`)
- **PDF Parser:** `pdf-parse`

---

## 🚀 Kaise Padhein?

1. **DAY-1** se sequentially shuru karein — har chapter agle chapter ka base banata hai.
2. **DAY-2** aur **DAY-5** ke Node.js code ko apne terminal par run karke test karein.
3. Har `README.md` ke end mein diye gaye **Interview Questions (English + Hinglish)** aur **Revision Checklist** se apni taiyari verify karein.

---

⭐ **Happy Learning & Building with GenAI!**