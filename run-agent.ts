// run-agent.ts
 import { Agent, Tool } from "./agent-loop.ts";
 import OpenAI from "openai"

 // 第一步：实现 LLM 调用（这里用 DeepSeek 为例）
 async function callLLM(prompt: string): Promise<string> {
   const response = await fetch("https://api.deepseek.com/chat/completions", {
     method: "POST",
     headers: {
       "Content-Type": "application/json",
       Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
     },
     body: JSON.stringify({
       model: "deepseek-chat",
       messages: [{ role: "user", content: prompt }],
     }),
   });
   const data = await response.json();
   return data.choices[0].message.content;
 }

 // 第二步：定义工具
 const searchWeb: Tool = {
   name: "web_search",
   description: "搜索互联网，返回相关网页标题和摘要",
   execute: async (args) => {
     // 实际调用搜索 API
     return "搜索结果：xxx";
   },
 };

 const readFile: Tool = {
   name: "read_file",
   description: "读取本地文件内容",
   execute: async (args) => {
     // 这里才真正执行读取操作
     return "文件内容：...";
   },
 };

 // 第三步：创建 Agent 实例
 const agent = new Agent([searchWeb, readFile], callLLM);

 // 第四步：运行
 const result = await agent.run("查一下今天的天气");
 console.log(result);


 // 如果只是想跑通逻辑，用一个"模拟 LLM"代替：
 const mockLLM = async (prompt: string) => {
   if (prompt.includes("天气")) return "web_search";
   if (prompt.includes("文件")) return "read_file";
   return "DONE";
 };

 const agent = new Agent([searchWeb, readFile], mockLLM);
 const result = await agent.run("查一下天气");
 console.log(result); // → "调用了 web_search → ..."