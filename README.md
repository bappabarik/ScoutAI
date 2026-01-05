# 🧠 ScoutAI – Tool-Augmented Stateful LLM Agent

![Node.js](https://img.shields.io/badge/Runtime-Node.js%20%7C%20Bun-green)
![LangChain](https://img.shields.io/badge/LangChain-Framework-blue)
![LangGraph](https://img.shields.io/badge/LangGraph-Stateful%20Agents-purple)
![Groq](https://img.shields.io/badge/LLM-Groq%20LLaMA--3.3--70B-orange)
![Tavily](https://img.shields.io/badge/Tool-Tavily%20Search-yellow)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

ScoutAI is a **tool-augmented, stateful AI agent** built using **LangChain** and **LangGraph** that combines large language model reasoning with real-time web search. The agent dynamically decides when to invoke external tools and maintains conversation memory across multiple turns.

---

## 🚀 Features

- **Tool-Augmented Reasoning**  
  Dynamically decides between LLM reasoning and external tool execution.

- **Stateful Conversations**  
  Maintains multi-turn context using in-memory checkpointing.

- **Dynamic Tool Calling**  
  Integrates real-time web search via **Tavily Search API**.

- **LLM Orchestration with LangGraph**  
  Uses a directed state graph for controlled agent execution.

- **CLI-Based Interaction**  
  Simple command-line interface for interactive conversations.

---

## 🏗️ Architecture Overview

1. User inputs a query via CLI  
2. LLM processes the request  
3. Agent decides whether to:
   - Respond directly, or
   - Invoke a tool (web search)
4. Tool results are fed back to the LLM  
5. Final response is returned to the user  
6. Conversation state is preserved for subsequent turns  

---

## 🛠️ Tech Stack

- **Runtime:** Node.js / Bun  
- **LLM:** Groq (LLaMA-3.3-70B)  
- **Agent Framework:** LangChain, LangGraph  
- **Tools:** Tavily Search  
- **Memory:** LangGraph MemorySaver  
- **Interface:** Command Line (CLI)  

---

## 📂 Project Structure

```txt
.
├── index.js          # Main agent implementation
├── README.md         # Project documentation
```

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/scoutai.git
cd scoutai
```

### 2️⃣ Install Dependencies
```bash
bun install
# or
npm install
```

### 3️⃣ Environment Variables

Create a `.env` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

**Getting API Keys:**
- **Groq API Key** - Sign up at [console.groq.com](https://console.groq.com)
- **Tavily API Key** - Get yours at [tavily.com](https://tavily.com)

---

## ▶️ Running the Agent
```bash
bun run index.js
# or
node index.js
```

The agent will start in interactive mode, ready to answer your queries.

---

## 💬 Example Interaction
```text
You: What is LangGraph?
AI: LangGraph is a framework for building stateful, multi-step AI agents 
    with cyclical graphs. It extends LangChain with advanced orchestration 
    capabilities for complex agent workflows...

You: Who created it?
AI: LangGraph was created by LangChain, the company behind the popular 
    LangChain framework. It was developed to address the need for more 
    sophisticated agent architectures...

You: /bye
AI: Goodbye! 👋
```

### Commands

- Type any question to interact with the agent
- Type `/bye` to exit the application

---

## 🧩 Key Concepts Used

| Concept | Description |
|---------|-------------|
| **LLM Tool Calling** | Agent decides when and how to use external tools |
| **Conditional Routing** | Graph execution branches based on agent decisions |
| **Stateful Agent Design** | Maintains conversation context and memory |
| **Memory Checkpointing** | Persists state across sessions |
| **Directed Execution Graphs** | Structured workflow with nodes and edges |
| **Multi-Turn Reasoning** | Handles follow-up questions with context |

---

## 📌 Use Cases

- 🔍 **AI Research Assistants** - Answer complex technical questions
- 👨‍💻 **Developer Productivity Agents** - Help with documentation and troubleshooting
- 📚 **Knowledge Retrieval Systems** - Search and synthesize information
- 🧪 **Agent Workflow Experimentation** - Test and prototype AI agent architectures
- 🎓 **Educational Tools** - Interactive learning assistants
- 📊 **Business Intelligence** - Research markets, competitors, and trends

---

## 🔮 Future Enhancements

- [ ] Persistent memory with Redis or database integration
- [ ] Multiple tool integrations (calculator, code execution, etc.)
- [ ] Streaming responses for real-time output
- [ ] Web-based UI with React or Next.js
- [ ] Agent monitoring and performance evaluation
- [ ] Multi-agent collaboration
- [ ] Custom tool creation interface
- [ ] Voice interaction support
- [ ] RAG (Retrieval Augmented Generation) integration
- [ ] Fine-tuning capabilities

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **LangGraph** - For the powerful agent framework
- **Groq** - For blazing-fast LLM inference
- **Tavily** - For reliable web search capabilities
- **LangChain** - For the foundational agent primitives

---

## 📬 Contact

**X** - [@bappabarik354](https://x.com/bappabarik354)

Project Link: [https://github.com/bappabarik/ScoutAI](https://github.com/bappabarik/ScoutAI)

---

<div align="center">

**⭐ Star this repo if you find it useful!**

Made with ❤️ by [Bappa Barik](https://github.com/bappabarik)

</div>
