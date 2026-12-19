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
  const response = await client.chat.completions.create({
    messages: messages,
    model: 'openai/gpt-oss-120b',
  });

  messages.push({
    role: "assistant",
    content: response.choices[0].message.content,
  });
  console.log("Assistant==>", response.choices[0].message.content);
}

function main() {
  const messages = [];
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
