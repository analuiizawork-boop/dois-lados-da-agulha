#!/bin/bash
# Script para gerar o quadro-chave do site Dois Lados da Agulha
# Uso: ./gerar_quadro_chave.sh

cd /home/analuiizawork

# Verificar se o flow-mcp está rodando
if ! node /home/analuiizawork/flow-mcp/dist/index.js status 2>/dev/null | grep -q "role"; then
    echo "Erro: flow-mcp não está rodando. Inicie com: cd ~/flow-mcp && npm start"
    exit 1
fi

PROJECT_NAME="dois-lados-da-agulha-quadro-chave"
OUTPUT_DIR="/home/analuiizawork/Sites/dois-lados-da-agulha/fonte"

echo "Gerando quadro-chave para: $PROJECT_NAME"

# Prompt para o quadro-chave - cena de abertura mostrando o conceito
# Preto profundo (#121212), ferramentas de tatuagem e piercing em destaque
PROMPT='A dark elegant studio setup with black background (#121212), tattoo machines and piercing tools arranged artistically on a surface, soft purple (#7B2CBF) and red (#E63946) light accents, cinematic lighting, shallow depth of field, professional studio photography, no text, no people in frame, artistic composition'

# Usar o flow-mcp diretamente via node
node /home/analuiizawork/flow-mcp/dist/index.js generate \
    --project "$PROJECT_NAME" \
    --scenes "[{\"type\":\"image\",\"prompt\":\"$PROMPT\",\"aspect_ratio\":\"16:9\"}]"

echo "Quadro-chave gerado. Aguarde o download..."
echo "Arquivo será salvo em: $OUTPUT_DIR/quadro-chave.png"
