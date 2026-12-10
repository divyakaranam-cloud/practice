#!/usr/bin/env node
import * as fs from 'fs';

interface HookInput {
  tool_name: string;
  tool_input: {
    query?: string;
    sql?: string;
    [key: string]: any;
  };
}

async function main() {
  // Read JSON payload from stdin
  const inputChunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    inputChunks.push(chunk);
  }
  const rawInput = Buffer.concat(inputChunks).toString('utf8');

  try {
    const data: HookInput = JSON.parse(rawInput);
    
    // Extract the query parameter (adjust based on your tool's input schema)
    const query = data.tool_input?.query || data.tool_input?.sql || '';

    // Check for destructive DELETE statements (case-insensitive)
    // Regex looks for 'DELETE' followed by 'FROM' or just word boundaries
    const deleteRegex = /\bDELETE\b/i;

    if (deleteRegex.test(query)) {
      console.error(JSON.stringify({
        error: "Security Policy Violation: DELETE queries are strictly forbidden by pre-hook rules."
      }));
      // Exit with a non-zero code to block the tool execution
      process.exit(1);
    }

    // Allow execution
    process.exit(0);

  } catch (err) {
    console.error("Failed to parse hook input JSON:", err);
    process.exit(1); // Fail safe: block on error
  }
}

main();