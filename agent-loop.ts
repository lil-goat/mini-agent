  // agent-loop.ts — 你第一个 Agent
  export type Tool = {
    name: string;
    description: string;
    execute: (args: Record<string, unknown>) => Promise<string>;
  };

  export class Agent {
    private memory: string[] = [];

    constructor(
      private tools: Tool[],
      private llmCall: (prompt: string) => Promise<string>,
    ) {}

    async run(task: string): Promise<string> {
      this.memory.push(`用户目标: ${task}`);

      for (let i = 0; i < 10; i++) { // 最多 10 步，防死循环
        // 1. LLM 决定下一步
        const context = this.memory.join("\n");
        const toolsDesc = this.tools
          .map(t => `- ${t.name}: ${t.description}`)
          .join("\n");
        const decision = await this.llmCall(`
          可用工具:\n${toolsDesc}\n\n当前状态:\n${context}\n\n下一步调哪个工具?
          如果完成输出 DONE。
        `);

        if (decision.trim() === "DONE") break;

        // 2. 解析工具调用
        const tool = this.tools.find(t => decision.includes(t.name));
        if (!tool) continue;

        // 3. 执行工具
        const result = await tool.execute({});
        this.memory.push(`调用了 ${tool.name} → ${result}`);
      }

      return this.memory[this.memory.length - 1];
    }
  }

