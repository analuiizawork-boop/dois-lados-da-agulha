#!/usr/bin/env node
/**
 * Script para gerar o vídeo de abertura do site Dois Lados da Agulha
 * Usando o Google Flow MCP
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const PROJECT_NAME = 'dois-lados-da-agulha';
const OUTPUT_DIR = '/home/analuiizawork/Sites/dois-lados-da-agulha/fonte';
const FLOW_MCP_DIR = '/home/analuiizawork/flow-mcp';

// Prompt do quadro-chave
const QUADRO_CHAVE_PROMPT = `
Wide establishing shot of a modern tattoo studio at night, deep black background (#121212), tattoo machines and piercing tools arranged artistically on a dark surface, soft purple (#7B2CBF) and red (#E63946) light accents from studio lamps, cinematic lighting, shallow depth of field, professional studio photography, no text, no people in frame, artistic composition on the left third, dark ambient atmosphere
`;

// Prompt do vídeo
const VIDEO_PROMPT = `
Single continuous shot, no cuts. The camera performs a slow dolly-in through the dark tattoo studio from the entrance toward the work area. First third: dark studio interior with tools visible on surfaces. Middle: purple and red accent lights illuminate the workspace as we pass. Final third: camera settles near a work station with a tattoo machine and ink, the atmosphere feels professional and artistic. Smooth, steady, cinematic motion, constant speed, no camera shake, no text, no logos, no people. Lighting stays consistent with purple and red accents.
`;

function runFlowMCP(method, params) {
    return new Promise((resolve, reject) => {
        const proc = spawn('node', [path.join(FLOW_MCP_DIR, 'dist', 'index.js')], {
            stdio: ['pipe', 'pipe', 'pipe']
        });

        let output = '';
        let errorOutput = '';

        proc.stdout.on('data', data => {
            output += data.toString();
        });

        proc.stderr.on('data', data => {
            errorOutput += data.toString();
        });

        proc.on('close', code => {
            if (code === 0) {
                try {
                    const result = JSON.parse(output);
                    resolve(result);
                } catch (e) {
                    // Se não for JSON, retorna o output bruto
                    resolve({ output });
                }
            } else {
                reject(new Error(`Exit code ${code}: ${errorOutput}`));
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

async function gerarQuadroChave() {
    console.log('Gerando quadro-chave...');

    const result = await runFlowMCP('flow_generate', {
        project: `${PROJECT_NAME}-quadro-chave`,
        scenes: [{
            type: 'image',
            prompt: QUADRO_CHAVE_PROMPT,
            aspect_ratio: '16:9'
        }]
    });

    console.log('Quadro-chave gerado:', JSON.stringify(result, null, 2));
    return result;
}

async function esperarQuadroChave(jobId) {
    console.log('Aguardando quadro-chave terminar...');
    const result = await runFlowMCP('flow_wait', {
        job_ids: [jobId],
        timeout_seconds: 300
    });
    console.log('Quadro-chave esperado:', JSON.stringify(result, null, 2));
    return result;
}

async function baixarQuadroChave(assetId) {
    console.log('Baixando quadro-chave...');
    const result = await runFlowMCP('flow_download', {
        asset_id: assetId,
        quality: 'upscaled'
    });
    console.log('Quadro-chave baixado:', JSON.stringify(result, null, 2));
    return result;
}

async function gerarVideo(quadroChavePath) {
    console.log('Gerando vídeo a partir do quadro-chave...');

    const result = await runFlowMCP('flow_generate', {
        project: PROJECT_NAME,
        scenes: [{
            type: 'video',
            prompt: VIDEO_PROMPT,
            aspect_ratio: '16:9',
            duration: 8,
            first_frame: quadroChavePath
        }]
    });

    console.log('Vídeo gerado:', JSON.stringify(result, null, 2));
    return result;
}

async function esperarVideo(jobId) {
    console.log('Aguardando vídeo terminar...');
    const result = await runFlowMCP('flow_wait', {
        job_ids: [jobId],
        timeout_seconds: 300
    });
    console.log('Vídeo esperado:', JSON.stringify(result, null, 2));
    return result;
}

async function baixarVideo(assetId) {
    console.log('Baixando vídeo...');
    const result = await runFlowMCP('flow_download', {
        asset_id: assetId,
        quality: 'upscaled'
    });
    console.log('Vídeo baixado:', JSON.stringify(result, null, 2));
    return result;
}

async function main() {
    try {
        // Verificar se o MCP está rodando
        console.log('Verificando status do MCP...');
        const status = await runFlowMCP('flow_status', {});
        console.log('Status:', JSON.stringify(status, null, 2));

        // Gerar quadro-chave
        const quadroResult = await gerarQuadroChave();
        if (!quadroResult.job_id) {
            throw new Error('Falha ao gerar quadro-chave');
        }

        // Esperar quadro-chave terminar
        const quadroWait = await esperarQuadroChave(quadroResult.job_id);
        const quadroAsset = quadroWait.assets?.[0];

        if (quadroAsset && quadroAsset.id) {
            // Baixar quadro-chave
            const quadroDownload = await baixarQuadroChave(quadroAsset.id);
            console.log('Quadro-chave salvo:', quadroDownload);
        }

        // Gerar vídeo
        const videoResult = await gerarVideo(path.join(OUTPUT_DIR, 'quadro-chave.png'));
        if (!videoResult.job_id) {
            throw new Error('Falha ao gerar vídeo');
        }

        // Esperar vídeo terminar
        const videoWait = await esperarVideo(videoResult.job_id);
        const videoAsset = videoWait.assets?.[0];

        if (videoAsset && videoAsset.id) {
            // Baixar vídeo
            const videoDownload = await baixarVideo(videoAsset.id);
            console.log('Vídeo salvo:', videoDownload);
        }

        console.log('\nConcluído! Arquivos em:', OUTPUT_DIR);
        console.log('Lista de arquivos:');
        const files = fs.readdirSync(OUTPUT_DIR);
        files.forEach(f => console.log(' -', f));

    } catch (err) {
        console.error('Erro:', err.message);
        if (err.stack) {
            console.error(err.stack);
        }
        process.exit(1);
    }
}

main();
