# Gustavo Gonçalves — AI Design & Growth

Portfólio pessoal estático construído com HTML5, CSS3 e JavaScript puro.

## Estrutura

- `index.html`: página principal do portfólio (Hero, Expertise, Background e Contact).
- `contatos/index.html`: página de contatos, publicada na rota `/contatos/`.
- `css/`: estilos separados por responsabilidade.
- `js/`: módulos JavaScript para navegação, tema, transições e interações.
- `assets/`: diretório reservado para imagens, ícones e fontes locais.

## Executar localmente

Como o projeto usa módulos JavaScript (`type="module"`), abra-o por um servidor local — não diretamente com `file://`.

Com Python:

```bash
python -m http.server 8000
```

Depois acesse:

- http://localhost:8000/
- http://localhost:8000/contatos/

Também funciona com a extensão Live Server do VS Code.

## Publicação

O projeto é estático e pode ser publicado diretamente na Vercel, Netlify ou GitHub Pages. A página de contatos está em `contatos/index.html`, portanto o caminho `/contatos/` funciona em hospedagens estáticas que servem `index.html` dentro de diretórios.

## Personalização

- Cores e tokens: `css/variables.css`
- Conteúdo principal: `index.html`
- Conteúdo de contatos: `contatos/index.html`
- Transições: `css/transitions.css` e `js/transitions.js`
- Tema: `js/theme.js` e `js/theme-controller.js`

## Observações

- A preferência de tema é salva em `localStorage` e, na primeira visita, segue a preferência do sistema.
- As animações respeitam `prefers-reduced-motion`.
- Os projetos apresentados são uma seleção inicial de trabalhos e conceitos. Revise textos, permissões de divulgação e links antes de publicar o site.
- As fontes são carregadas do Google Fonts; para uma versão totalmente independente de serviços externos, adicione os arquivos das fontes em `assets/fonts/` e atualize o CSS.
