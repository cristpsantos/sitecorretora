# São José Corretora de Seguros — site institucional

Site estático (HTML, CSS e JavaScript puros), sem etapa de build e sem backend próprio, pronto para ser hospedado em qualquer serviço de arquivos estáticos ou hospedagem compartilhada.

## O que está incluído

- Página inicial (`index.html`) com hero de tela cheia, apresentação da corretora, números institucionais (16 seguradoras no portfólio, registro SUSEP e todos os ramos), diferenciais, soluções de seguro e consórcios com itens expansíveis, faixa de chamada, passo a passo, formulário de cotação e chamada final.
- Página de Política de Privacidade (`privacidade.html`), alinhada à LGPD.
- Identidade visual profissional em verde institucional, dourado, marrom e creme, com marca tipográfica e monograma **SJ** transparente (sem fundo), acompanhado de um traço dourado.
- Tipografia **Inter** (textos) e **Inter Tight** (títulos), hospedadas localmente (sem chamadas ao Google Fonts).
- Layout inspirado em referências do setor de seguros: seções alternadas entre claro e escuro, cartões arredondados, botões em pílula e chamadas em destaque.
- Layout responsivo (celular, tablet e desktop), menu mobile acessível e animações que respeitam a preferência de movimento reduzido.
- Formulário de cotação incorporado do **Google Forms**, com link alternativo para abrir em uma nova aba.
- Alternativas de contato por WhatsApp e e-mail.

## Estrutura de arquivos

```text
.
├── index.html
├── privacidade.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── fonts/
    │   ├── inter-latin.woff2
    │   └── inter-tight-latin.woff2
    ├── img/
    │   ├── favicon.svg
    │   ├── logo.svg
    │   └── og-image.png
    └── js/
        └── main.js
```

## Como visualizar no computador

Não abra o `index.html` diretamente como `file://`, pois o navegador bloqueia alguns recursos nesse modo. Use um servidor local simples:

```powershell
# Com Node.js instalado
npx serve .

# Ou com Python instalado
python -m http.server 8000
```

Depois acesse `http://localhost:3000` (ou `http://localhost:8000`). Para carregar o formulário incorporado, o computador precisa estar conectado à internet.

## Como publicar

1. Faça upload de **todo o conteúdo desta pasta** para a pasta pública da hospedagem (normalmente `public_html`, `www` ou `htdocs`), mantendo a estrutura de pastas.
2. Ative o certificado SSL/HTTPS (Let's Encrypt ou o certificado da própria hospedagem).
3. Acesse o domínio e teste o menu, os links de WhatsApp e o envio do formulário.

Não há domínio fixo no código: os links internos são relativos, então o site funciona tanto no domínio principal quanto em um subdomínio ou subpasta.

### Ajustes recomendados depois de definir o domínio

- Em `index.html`, no `<head>`, atualize `<meta property="og:image">` para a URL absoluta da imagem (ex.: `https://www.seudominio.com.br/assets/img/og-image.png`).
- Se desejar, adicione `<link rel="canonical" href="https://www.seudominio.com.br/">` e um `sitemap.xml`.
- Confira se o redirecionamento de `www` / sem `www` está funcionando.

## Formulário de cotação — Google Forms

O formulário está incorporado diretamente na seção `#cotacao` de `index.html`, por meio de um `<iframe>` do Google Forms:

```text
https://docs.google.com/forms/d/e/1FAIpQLSfYaIwOtNjWF_0gITrYzv6c9lHYSkbYZGQyjKbqv0DEbNZvBA/viewform?embedded=true
```

### Como funciona

- O visitante preenche e envia o formulário sem sair do site.
- As respostas ficam disponíveis na aba **Respostas** do formulário no Google Forms (e na planilha vinculada, se houver).
- Para receber um aviso por e-mail a cada nova resposta, vincule uma planilha do Google Sheets ao formulário (**Respostas → Vincular ao Planilhas**) e, na planilha, ative **Ferramentas → Configurações de notificação → Receber notificação por e-mail para alterações**.
- Abaixo do formulário há um link **“Abrir o formulário em nova aba”**, útil caso o navegador ou alguma extensão bloqueie a incorporação.
- O iframe usa `loading="lazy"` e altura definida no CSS (`.google-form-frame`): 1344 px no desktop, 1600 px em telas de até 720 px e 1740 px em telas de até 400 px. Se o formulário crescer ou sobrar espaço em branco, ajuste esses valores em `assets/css/style.css`.
- Em telas de até 1120 px, o cartão do formulário aparece **antes** do bloco lateral de contato.

### Importante: o formulário precisa estar publicado para qualquer pessoa

Para que visitantes do site consigam responder sem fazer login, o formulário precisa estar acessível publicamente. Se a incorporação exibir **“Acesse a sua conta do Google — Você precisa fazer login para acessar este conteúdo”**, faça o seguinte no Google Forms:

1. Abra o formulário e clique em **Publicar** (parte superior direita).
2. Clique em **Gerenciar** e, em **Acesso geral**, escolha a opção que permite o acesso a **qualquer pessoa com o link**.
3. Clique em **Concluir** e depois em **Publicar**.
4. Teste o site em uma **janela anônima** do navegador, sem estar logado na sua conta do Google.

Se a opção de acesso público não aparecer, verifique com o administrador da conta Google Workspace se o compartilhamento de formulários fora da organização está liberado (Admin Console → Apps → Google Workspace → Formulários → compartilhamento externo). O código do site não consegue contornar essa restrição: ela é uma configuração de privacidade do próprio Google Forms.

### Se alterar o formulário no Google Forms

1. No Google Forms, abra **Enviar** e copie o link público ou o código de incorporação.
2. Em `index.html`, substitua o `src` do iframe `#formulario-cotacao` e também o `href` do link “Abrir o formulário em nova aba”.
3. Se a quantidade de perguntas mudar, ajuste a altura do iframe em `assets/css/style.css`.
4. A Política de Privacidade já menciona o Google Forms como terceiro responsável pelo processamento do formulário. Se o serviço for trocado, atualize também `privacidade.html`.

> Os cards de seguro e os links do rodapé levam o visitante até a seção de cotação. A pré-seleção automática de um produto dentro do Google Forms exigiria os IDs de pré-preenchimento (`entry.XXXX`) de cada campo, que podem ser adicionados depois com o recurso “Obter link pré-preenchido” do próprio Google Forms.

## Onde atualizar contatos e textos

| O que atualizar | Onde |
| --- | --- |
| Telefone exibido, links do WhatsApp e e-mail público | `index.html` e `privacidade.html` (busque por `99608-3469`, `wa.me/5562996083469` e `contato@saojosecorretora.com.br`) |
| Formulário incorporado (link do iframe e link alternativo) | `index.html`, seção `#cotacao` (elemento `#formulario-cotacao` e link “Abrir o formulário em nova aba”) |
| Altura do formulário incorporado | `assets/css/style.css` (classe `.google-form-frame`) |
| Ramos de seguros e textos | `index.html` (seção `#seguros` e `#cotacao`) e `privacidade.html` |
| Cores, fontes e tamanhos | `assets/css/style.css` (variáveis no `:root` e blocos `@font-face`) |
| Coberturas exibidas em cada solução | `index.html`, seção `#seguros` (listas `.svc-bullets` dentro de cada `.svc-card`) |
| Quantidade de seguradoras do portfólio e textos sobre consórcios | `index.html` (busque por `16 seguradoras` e `Consórcios`) |
| Dados empresariais (CNPJ, SUSEP, razão social) | `index.html`, `privacidade.html` e `README.md` |

Os dados atuais da empresa no site são:

- **São José Corretora de Seguros Ltda**
- **CNPJ:** 55.060.544/0001-30
- **SUSEP:** 242157571
- **WhatsApp / Telefone:** (62) 99608-3469
- **E-mail público:** contato@saojosecorretora.com.br

Não foi cadastrado endereço físico, pois nenhum foi informado. O atendimento é apresentado como online, para todo o Brasil.

## Checklist de teste antes de publicar

- [ ] Menu desktop e menu mobile abrem/fecham e navegam para todas as seções.
- [ ] Links dos cards de seguro e do rodapé levam à seção de cotação.
- [ ] Formulário do Google Forms está **publicado com acesso para qualquer pessoa com o link**.
- [ ] Formulário carrega dentro da seção de cotação no celular e no desktop (teste em janela anônima, sem login no Google).
- [ ] Envio de teste pelo formulário aparece na aba Respostas do Google Forms (e chega ao e-mail, se as notificações estiverem configuradas).
- [ ] Link “Abrir o formulário em nova aba” funciona.
- [ ] Links de WhatsApp abrem a conversa com o número correto.
- [ ] Link da Política de Privacidade abre corretamente (`privacidade.html`).
- [ ] Site não apresenta rolagem horizontal em celular, tablet e desktop.
- [ ] Ano no rodapé e dados de CNPJ/SUSEP estão corretos.

## Créditos e licenças

- Fontes **Inter** e **Inter Tight** (Google Fonts / Fontsource), distribuídas sob a SIL Open Font License.
- Ícones em SVG desenhados diretamente no projeto.
- Logotipo **SJ** (SVG com curvas próprias, transparente — sem fundo — e com traço dourado), favicon e imagem de compartilhamento criados exclusivamente para esta marca.
