# Site – Cauã Galdino

Site estático (HTML + CSS + JavaScript). Não precisa de servidor, banco de dados nem build:
basta enviar **toda a pasta** para uma hospedagem de arquivos estáticos.

## Estrutura

```
index.html                  página (abra este arquivo)
assets/
  css/styles.css            visual (cores, fontes, layout, responsivo)
  js/data.js                CONTEÚDO: textos EN/PT, clientes, tópicos, destaques, caminhos das imagens
  js/app.js                 comportamento: idioma, tema, filtros, galeria, ampliar imagem
  img/
    screenshots/            prints dos gerenciadores (nomes neutros, sem ligação com marcas)
    companies/              imagens de notícia/site de cada empresa (EN e PT)
    favicon.svg             ícone da aba
    og-image.jpg            imagem de pré-visualização (WhatsApp, LinkedIn etc.)
  pdf/
    Resume-Caua-Galdino.pdf        currículo em inglês (botão "Download resume")
    Curriculo-Caua-Galdino.pdf     currículo em português (botão "Baixar currículo")
  fonts/                    fontes hospedadas junto (Schibsted Grotesk, Caveat) + licenças
```

## Como publicar

Mantenha a estrutura de pastas exatamente como está (os caminhos são relativos).

- **Netlify:** acesse app.netlify.com/drop e arraste a pasta inteira. Pronto.
- **Vercel / Cloudflare Pages:** crie um projeto novo, envie a pasta (sem comando de build, diretório de saída = a própria pasta).
- **GitHub Pages:** suba o conteúdo da pasta para um repositório e ative Pages (branch principal, pasta raiz).
- **Hospedagem comum (cPanel, Hostinger, Locaweb etc.):** pelo Gerenciador de Arquivos ou FTP, envie o conteúdo da pasta para `public_html` (ou a pasta do seu domínio). O `index.html` deve ficar na raiz.

Também funciona abrindo `index.html` direto no computador (as fontes podem variar sem servidor).

## Depois de escolher o domínio

1. Em `index.html`, troque `content="assets/img/og-image.jpg"` por o endereço completo,
   por exemplo `content="https://seudominio.com/assets/img/og-image.jpg"`. Sem isso, algumas redes
   sociais não mostram a imagem de pré-visualização.
2. Atualize o link do portfólio no seu LinkedIn para o novo endereço.

## Como editar

- **Textos, clientes, tópicos e destaques amarelos:** `assets/js/data.js`.
  Em português e em inglês. Os destaques usam `[[assim]]` em volta do trecho.
- **Trocar currículo:** substitua os dois PDFs em `assets/pdf/` mantendo os mesmos nomes.
- **Trocar um print ou imagem:** substitua o arquivo em `assets/img/...` mantendo o nome (ou mude o caminho em `data.js`).
- **Anúncio do topo (estilo Google Search):** texto em inglês no `index.html` e em português em `assets/js/data.js` (`PTD`). O endereço do site foi omitido de propósito; se quiser mostrar o seu domínio, acrescente uma linha no bloco `.serp-meta`.
- **Cores e tamanhos:** `assets/css/styles.css` (variáveis no começo do arquivo: `--hl` é o amarelo do destaque).

## Observações

- Os prints dos gerenciadores têm nomes de arquivo neutros (ex.: `meta-ads-3.jpg`) de propósito, para não ligar um print a uma marca.
- As fontes são livres (SIL Open Font License); as licenças estão em `assets/fonts/`.
- A escolha de idioma e de tema (claro/escuro) fica salva no navegador de quem visita.
