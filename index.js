import { ChatGroq } from "@langchain/groq";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import readline from "node:readline/promises";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily";
import { MemorySaver } from "@langchain/langgraph";

// Here we only save in-memory
const memory = new MemorySaver();

/**
 * Initialise the tool node
 */
const websearchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
  // includeAnswer: false,
  // includeRawContent: false,
  // includeImages: false,
  // includeImageDescriptions: false,
  // searchDepth: "basic",
  // timeRange: "day",
  // includeDomains: [],
  // excludeDomains: [],
});
const tools = [websearchTool]
const toolNode = new ToolNode(tools);


/**
 * 1. Define node function
 * 2. Build the graph
 * 3. compile and invoke the graph
 */

/**
 * Initialize the LLM
 */

const llm = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
  // other params...
}).bindTools(tools);


async function callModel(state) {
//   console.log("Calling LLM...");
  const response = await llm.invoke(state.messages)
  return { messages: [response]};
}

function shouldContinue(state){
    // put your condition
    // whether to call a tool or end

    // console.log('state', state);
    const lastMessage = state.messages[state.messages.length - 1]
    if (lastMessage.tool_calls.length > 0) {
        return 'tools'
    }
    
    return '__end__';
}

const workflow = new StateGraph(MessagesAnnotation)
  .addNode("agent", callModel)
  .addNode("tools", toolNode)
  .addEdge("__start__", "agent")
  .addEdge("tools", "agent")
  .addConditionalEdges("agent", shouldContinue)

/**
 * Compile the graph
 */

const app = workflow.compile({ checkpointer: memory });

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  while (true) {
    const userInput = await rl.question("You: ");
    if (userInput === "/bye") break;

    const finalState = await app.invoke({
      messages: [{ role: "user", content: userInput }],
    }, { configurable: { thread_id: "1" } });

    const lastMessage = finalState.messages[finalState.messages.length - 1]

    console.log("AI: ", lastMessage.content);
  }
  rl.close();
}

main();
