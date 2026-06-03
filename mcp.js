import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
    name: "Weather Data Fetcher",
    version: "1.0.0",
});

async function getWeatherDataByCityName(city) {
    if (city.toLowerCase() === "patiala") {
        return {
            temp: "30C",
            forecast: "chances of high raining",
        };
    }

    if (city.toLowerCase() === "delhi") {
        return {
            temp: "40C",
            forecast: "chances of high wind",
        };
    }

    return {
        temp: null,
        error: "unable to get data",
    };
}

server.tool(
    "getWeatherDataByCityName",
    {
        city: z.string(),
    },
    async ({ city }) => {
        const result = await getWeatherDataByCityName(city);

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(result),
                },
            ],
        };
    }
);

async function init() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

init();