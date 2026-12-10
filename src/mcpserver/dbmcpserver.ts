//install modelcontextprotocol/sdk: npm install @modelcontextprotocol/sdk

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {z} from "zod";
import mysql from "mysql2/promise";
import {dbConfiguration} from "../config/env.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio";
import {CHINOOK_SCHEMA} from "../config/schema.js";

//Create MCP server instance
const server = new McpServer(
    {
        name: "db server",
        version : "1.0.0"
    }
);



//Define a tool
server.registerTool(
    
    "Chinook_db_schema",
    {description: "To get the schema of the chinook db",
     inputSchema : {}
    },
    async ()=>{
        return {
            content : [
                {
                    type: "text",
                    text:CHINOOK_SCHEMA
                }
            ]
        }
    }
    
);




server.registerTool(
    "chinookdb_execute_query",
    {description: "To execute the select queries from the chinook db",
    inputSchema:{query: z.string()}
    },
    async ({query}) =>{
        // const normalizedQuery = query.trim().toUpperCase();
        // if(!normalizedQuery.startsWith("SELECT")){
        //      throw new Error("Security Violation: Only SELECT queries are permitted. DELETE, UPDATE, and INSERT statements are blocked.");
        // }
        
        // const forbiddenWords = /DELETE|DROP|UPDATE|INSERT/;
        // if(forbiddenWords.test(normalizedQuery)){
        //     throw new Error("Security Violation: Destructive SQL commands are strictly prohibited.");

        // }
        console.error(dbConfiguration);
        

    console.error("DB config:", {
        host: dbConfiguration.host,
        user: dbConfiguration.user,
        port: dbConfiguration.port,
        passwordExists: !!dbConfiguration.password
    });
        const connection = await mysql.createConnection(dbConfiguration);
        try{
            const [rows] = await connection.execute(query);
            return {
                content:[{
                    type:"text",
                    text:JSON.stringify(rows, null, 2),
                }
                ]
            }
        }
        finally{
           connection.end();
                
        }
    }
);


async function main(){
    await server.connect(new StdioServerTransport());

}
main();
