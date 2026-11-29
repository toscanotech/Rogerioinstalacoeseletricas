# Rodrigo Instalações Elétricas — One Page

Site estático responsivo, preparado para GitHub e Cloudflare Pages.

## Teste local

Execute `python -m http.server 8080` nesta pasta e abra `http://localhost:8080`.

## Implantação no Cloudflare Pages

1. Crie o repositório no GitHub e envie os arquivos desta pasta à raiz do repositório.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
3. Selecione o repositório.
4. Framework preset: **None**; Build command: **vazio**; Build output directory: **/** (raiz).
5. Publique. Para o domínio gratuito `*.pages.dev`, os caminhos de CSS/JS/assets já funcionarão.

## Antes de publicar no domínio final

- Em `index.html`, altere `<link rel="canonical" href="https://rogerioinstalacoeseletricas.pages.dev/">` para o endereço definitivo (ou remova até defini-lo).
- Confirme com o Rodrigo: número WhatsApp **+55 11 99986-6017**, Instagram **@rodrigo.eletricista.oficial**, serviços, abrangência do atendimento, emissão de nota fiscal.
- Quando souber o domínio definitivo, transforme `og:image` e `image` do JSON-LD em URLs absolutas e crie `sitemap.xml`.
- Se quiser Google Business Profile, confira as informações de nome, telefone e localização antes de cadastrar a URL.

## Formulários

Há dois formulários equivalentes, ambos funcionais sem servidor: o modal acionado pelo botão flutuante verde (logo WhatsApp) e o formulário da seção Orçamento. Os dados são montados no navegador e encaminhados por link `wa.me` ao número informado. **Nenhum dado é salvo** no projeto; a pessoa precisa confirmar o envio no WhatsApp. Ao tocar em um serviço, o popup abre com aquele serviço pré-selecionado.

## Estrutura

- `index.html`: conteúdo, SEO, dados estruturados, menus e formulários
- `styles.css`: identidade visual responsiva e animações
- `script.js`: menu, modal, mensagem WhatsApp, rolagem e interações
- `assets/`: logo oficial, favicon, ícone iOS e arte de compartilhamento

Desenvolvido por ToscanoTech.