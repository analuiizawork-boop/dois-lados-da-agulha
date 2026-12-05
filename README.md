# Dois Lados da Agulha - Site Cinematográfico

**Localização:** `~/Sites/dois-lados-da-agulha/`

## Estrutura do Projeto

```
dois-lados-da-agulha/
├── brief.json              # Documento de brief completo
├── conceito.md             # Conceito visual e roteiro do vídeo
├── fonte/                  # Fontes (vídeo, imagens geradas pelo MCP)
├── site/                   # Arquivos do site
│   ├── index.html         # Página principal
│   ├── estilo.css         # Estilos (paleta: preto, roxo, vermelho, verde)
│   ├── app.js             # Scripts JavaScript
│   ├── config.js          # Configuração (whatsapp, e-mail)
│   └── assets/
│       ├── frames/        # Frames do vídeo de abertura (120)
│       └── img/           # Imagens das seções
│           ├── sobre.webp
│           ├── servicos.webp
│           ├── port1-6.webp (galeria)
│           ├── cuidados.webp
│           ├── agendamento.webp
│           └── contato.webp
```

## Como Testar Localmente

```bash
cd ~/Sites/dois-lados-da-agulha/site
python3 -m http.server 4173
```

Depois abra: http://localhost:4173

## Configuração Necessária

1. **Substituir imagens placeholders** pelas imagens reais:
   - `site/assets/img/*.webp` - imagens das seções
   - `site/assets/frames/desktop/f_*.webp` - 120 frames do vídeo

2. **Configurar e-mail do formulário** em `site/config.js`:
   ```javascript
   email: "seu-email@exemplo.com"
   ```

3. **Alterar números de WhatsApp** em `site/config.js` se necessário:
   - WhatsApp geral
   - WhatsApp Erik (piercing)
   - WhatsApp Pablo (tatuagem)

## Identidade Visual

- **Fundo:** #121212 (preto quente)
- **Roxo:** #7B2CBF (arte/criatividade)
- **Vermelho:** #E63946 (paixão/energia)
- **Verde:** #2F9372 (equilíbrio)
- **Fonte título:** Fraunces (serifa)
- **Fonte texto:** Inter Tight (sans-serif)

## Próximos Passos

1. Gerar vídeo de abertura (8s) usando Google Flow:
   ```bash
   cd ~/flow-mcp
   npm run build
   npm start
   ```

2. Extrair 120 frames do vídeo para `site/assets/frames/desktop/`

3. Gerar imagens das seções usando `mcp__flow__flow_agent_images`

4. Copiar os arquivos para `site/assets/img/`

5. Atualizar `site/config.js` com os números de WhatsApp corretos

## Hosting (opções)

- **Vercel:** `vercel deploy`
- **Netlify:** Drag & drop da pasta `site/`
- **GitHub Pages:** Publicar o repo

## Arquivos de Referência

- `brief.json` - Todos os detalhes do projeto
- `conceito.md` - Roteiro e direção de arte
- `gerar_quadro_chave.sh` - Script para gerar quadro-chave (precisa do MCP rodando)
