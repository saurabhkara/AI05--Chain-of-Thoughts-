import dotenv from "dotenv";
import OpenAI from "openai";
import readLine from "readline";

dotenv.config({ quiet: true });

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

async function chat(messages) {
  while(true){
    const response = await client.chat.completions.create({
      messages: messages,
      model: 'openai/gpt-oss-120b',
    });
    
    messages.push({
      role: "assistant",
      content: response.choices[0].message.content,
    });
    console.log("Assistant==>", response.choices[0].message.content);
    if(response.choices[0].message.content.includes('<answer>')){
      break;
    }
  }
}

function main() {
  const messages = [{
    role:'system',
    content:`you are helpful assitant you help user with their question to resolve. 
    you work in the two steps:
      1.Thinking
      2.Answer
    You work step by step. Return your answer when you are done with with thinking step.
    Always return your response this format
    If you are in think step
      return in this format <thinking>reasoning</thinking>
      Donot return your answer in the thinking step and also donot use <answer> tag in thinking mode
    If you at answer step
      return your answer in this format<answer>answer<answer>
    `
  }];
  rl.question("You==>", async (question) => {
    messages.push({
      role: "user",
      content: question,
    });
    await chat(messages);
    rl.close();

  });
}
main();
