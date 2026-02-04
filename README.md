# Negrão do Transporte — Landing Page

Landing page de serviços para a empresa fictícia "Negrão do Transporte".

**Tecnologias:** HTML5, CSS3, JavaScript (Vanilla)


Como rodar localmente:

Opções rápidas para abrir o projeto no navegador:

- Abrir diretamente: dê duplo clique em `index.html` no explorador de arquivos.
- Usando o Live Server do VS Code: instale a extensão "Live Server" e clique em "Go Live".
- Usando um servidor Python (recomendado se quiser testes CORS/requests):

```bash
# Python 3
python -m http.server 8000
# depois abra http://localhost:8000
```

- Usando `npx serve` (Node.js):

```bash
npx serve . -l 5000
# depois abra http://localhost:5000
```

Observações:

- Formulário de contato no front-end é apenas simulado; para integrar envio real, conecte a uma API backend.
- O botão de WhatsApp aponta para um número de exemplo; substitua o telefone em `index.html` pelo seu número.

Funcionalidades implementadas:

- Hero section com CTA
- Grid de serviços (3 cards)
- Sobre nós (missão, visão, valores)
- FAQ em acordeão com controle via JS
- Formulário de contato com validação de campos e feedback
- Dark Mode (persistente via localStorage)
- Smooth Scroll para âncoras
- Botão flutuante do WhatsApp
- Toast de sucesso após envio

Boas práticas e Git:

- Use branches para desenvolver: `feat/layout`, `feat/javascript` etc.
- Não faça commits diretos na `main`; finalize via Pull Request.

Deploy:

Você pode hospedar em GitHub Pages, Netlify ou Vercel apontando para `index.html`.

