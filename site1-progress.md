# Progresso do Site - Dois Lados da Agulha
**Data:** 2026-12-05

## Estado Atual

### O que foi feito:
1. **Site criado** em `/home/analuiizawork/Sites/dois-lados-da-agulha/site/`
   - HTML completo com todas as seções (abertura, sobre, serviços, portfólio, cuidados, agendamento, contato)
   - CSS com paleta de cores (preto #121212, roxo #7B2CBF, vermelho #E63946, verde #2F9372)
   - JavaScript para scroll-triggered video playback

2. **Estrutura de arquivos:**
   ```
   site/
   ├── index.html
   ├── estilo.css
   ├── app.js
   └── assets/
       ├── frames/desktop/ (120 placeholder frames)
       ├── frames/mobile/ (placeholder frames)
       └── video/ (vazio - precisa do vídeo)
   ```

### O que falta fazer:
1. **Gerar vídeo de abertura** via Google Flow:
   - Criar quadro-chave (keyframe) 16:9
   - Gerar vídeo de 8 segundos com dolly-in pelo estúdio
   - Baixar em 720p ou 1080p

2. **Extrair frames** do vídeo:
   - 120 frames para desktop (1920px)
   - 120 frames para mobile (960px altura)
   - Formato WebP

3. **Gerar imagens das seções** via Google Flow:
   - sobre.webp
   - servicos.webp
   - cuidados.webp
   - agendamento.webp
   - contato.webp
   - 6 imagens de portfólio (port1-6.webp)

4. **Integrar arquivos no site:**
   - Copiar vídeo para `site/assets/video/abertura.mp4`
   - Copiar frames para `site/assets/frames/desktop/` e `mobile/`
   - Copiar imagens para `site/assets/img/`

## MCP Configuration
- **flow-mcp path:** `/home/analuiizawork/flow-mcp`
- **Project path:** `/home/analuiizawork/Sites/dois-lados-da-agulha`
- **Output dir:** `/home/analuiizawork/Sites/dois-lados-da-agulha/fonte/`

## Prompt do Vídeo (para Flow)

**Quadro-chave:**
```
Wide establishing shot of a modern tattoo studio at night, deep black background (#121212), tattoo machines and piercing tools arranged artistically on a dark surface, soft purple (#7B2CBF) and red (#E63946) light accents from studio lamps, cinematic lighting, shallow depth of field, professional studio photography, no text, no people in frame, artistic composition on the left third, dark ambient atmosphere
```

**Vídeo (8s):**
```
Single continuous shot, no cuts. The camera performs a slow dolly-in through the dark tattoo studio from the entrance toward the work area. First third: dark studio interior with tools visible on surfaces. Middle: purple and red accent lights illuminate the workspace as we pass. Final third: camera settles near a work station with a tattoo machine and ink, the atmosphere feels professional and artistic. Smooth, steady, cinematic motion, constant speed, no camera shake, no text, no logos, no people. Lighting stays consistent with purple and red accents.
```

## Comandos para Retomar

Após digitar `/site1`, executar:
1. Verificar conexão: `mcp__flow__flow_status`
2. Gerar quadro-chave: `mcp__flow__flow_generate` (project: "dois-lados-da-agulha-quadro-chave")
3. Esperar e baixar: `mcp__flow__flow_wait` + `mcp__flow__flow_download`
4. Gerar vídeo: `mcp__flow__flow_generate` (project: "dois-lados-da-agulha")
5. Extrair frames: `bash ~/.claude/skills/site-cinematografico/scripts/fatiar_frames.sh`
6. Gerar imagens das seções: `mcp__flow__flow_agent_images`

## Notas
- O servidor flow-mcp apresentou problema de conexão (CDP port 9333 never came up)
- O Chrome pode precisar ser reiniciado
- O site está rodando localmente em: http://localhost:4173 (Python HTTP server)
