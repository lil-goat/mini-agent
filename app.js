import OpenAI from "openai";
import { APIKey } from './utils/information.js'

const openai = new OpenAI({
        baseURL: 'https://api.deepseek.com',
        apiKey: APIKey,
});

async function main() {
  const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: "不小心把node_module git add 了怎么办" }],
    model: "deepseek-v4-pro",
    thinking: {"type": "enabled"},
    reasoning_effort: "high",
    stream: false,
  });

  console.log(completion.choices[0].message.content);
}

main();