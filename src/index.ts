import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import * as http from "http";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const PORT = 3000;

const mcpServer = new McpServer({
  name: "mcpinegimujeres",
  version: "1.0.0",
});

const transport = new WebStandardStreamableHTTPServerTransport({
  sessionIdGenerator: () => crypto.randomUUID(),
});

mcpServer.resource(
  "tasa-absorcion-nivel-educativo",
  "sep://tasa-absorcion-nivel-educativo",
  {
    description:
      "TASA DE ABSORCIÓN POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2024-2025.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-absorcion-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://tasa-absorcion-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "tasa-abandono-nivel-educativo",
  "sep://tasa-abandono-nivel-educativo",
  {
    description:
      "TASA DE ABANDONO ESCOLAR POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2023-2024.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-abandono-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://tasa-abandono-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);


mcpServer.resource(
  "eficiencia-terminal-nivel-educativo",
  "sep://eficiencia-terminal-nivel-educativo",
  {
    description:
      "EFICIENCIA TERMINAL POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2023-2024.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "eficiencia-terminal-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://eficiencia-terminal-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);


async function start() {
  await mcpServer.connect(transport);

  const httpServer = http.createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const body = Buffer.concat(chunks);

    const url = new URL(req.url!, `http://${req.headers.host}`);
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) {
        value.forEach((v) => headers.append(key, v));
      } else if (value !== undefined) {
        headers.set(key, value);
      }
    }

    const webRequest = new Request(url.toString(), {
      method: req.method,
      headers,
      body: body.length > 0 ? body : undefined,
    });

    const webResponse = await transport.handleRequest(webRequest);

    res.writeHead(
      webResponse.status,
      Object.fromEntries(webResponse.headers.entries())
    );

    if (webResponse.body) {
      const reader = webResponse.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }

    res.end();
  });

  httpServer.listen(PORT, () => {
    console.log(`MCP server running on http://localhost:${PORT}/mcp`);
  });
}

start().catch(console.error);
