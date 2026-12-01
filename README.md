# Barbie Magic Academy

Uma experiência estática de escola de magia feita com HTML, CSS e JavaScript puro. Inclui seleção de casa, laboratório de feitiços e exploração isométrica em Canvas 2D.

## Executar localmente

1. Baixe ou clone o projeto.
2. Abra `index.html` em um navegador atualizado.

Não é necessário instalar dependências, usar NPM ou executar uma etapa de build. Se o navegador restringir o armazenamento local ao abrir o arquivo diretamente, sirva a pasta com um servidor HTTP estático local.

Como alternativa, em uma instalação de Python já disponível, execute este comando na pasta do projeto e abra `http://localhost:8000`:

```text
python -m http.server 8000
```

## Publicar no GitHub Pages

1. Envie os arquivos do projeto para a raiz de um repositório no GitHub.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch desejada e a pasta **/(root)**; salve.
5. Aguarde a publicação e abra o endereço indicado pelo GitHub Pages.

O site não precisa de workflow de build. Os caminhos para CSS e JavaScript são relativos, então também funcionam quando o projeto é publicado em um subdiretório de repositório.

## Arquivos principais

- `index.html`: estrutura e conteúdo das telas.
- `style.css`: identidade visual, layout, responsividade e animações.
- `script.js`: onboarding, escolha de casa, feitiços e navegação.
- `src/game-scene.js`: movimentação, interações e interface da exploração.
- `src/scenery.js`: desenho do cenário isométrico em Canvas 2D.

A casa selecionada é salva no `localStorage` do navegador na chave `escolaDeMagiaCasa`.
