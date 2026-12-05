const { spawn } = require('child_process');
const path = require('path');

async function callMCP(method, params) {
    return new Promise((resolve, reject) => {
        const proc = spawn('node', [path.join(__dirname, '..', 'flow-mcp', 'dist', 'index.js')], {
            stdio: ['pipe', 'pipe', 'inherit']
        });

        let output = '';
        proc.stdout.on('data', data => {
            output += data.toString();
        });

        proc.on('close', code => {
            try {
                const result = JSON.parse(output);
                resolve(result);
            } catch (e) {
                reject(new Error(`Output not JSON: ${output.substring(0, 500)}`));
            }
        });

        proc.stdin.write(JSON.stringify({
            jsonrpc: '2.0',
            method,
            params,
            id: 1
        }) + '\n');

        proc.stdin.end();
    });
}

async function main() {
    console.log('Testing MCP connection...');
    try {
        const result = await callMCP('flow_status', {});
        console.log('Status result:', JSON.stringify(result, null, 2));
    } catch (err) {
        console.error('Error:', err.message);
    }
}

main();
