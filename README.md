# Site do Perspicio OS

Site estático em HTML, CSS e JavaScript, sem dependências, compilação, cookies, rastreamento ou recursos de terceiros. Tema e idioma escolhidos ficam só no navegador da pessoa.

## Ver no computador

```sh
python3 -m http.server 8080
```

Abra <http://localhost:8080>. Para publicar, envie a pasta como está; os caminhos são relativos e funcionam em qualquer subpasta.

## Organização

| Caminho | Conteúdo |
|---|---|
| `index.html` | Página e textos em português |
| `assets/css/perspicio-ui.css` | Perspicio UI para a web: valores do `Theme.qml` e componentes (janela, barra lateral, botões, diálogo) |
| `assets/css/site.css` | Disposição da página e dock |
| `assets/js/apps.js` | Lista de aplicativos, textos e capturas |
| `assets/js/site.js` | Idiomas, tema, janelas e dock; os textos em inglês ficam no começo |
| `assets/js/theme.js` | Aplica o tema antes do primeiro desenho |
| `assets/screens/` | Capturas: `<aplicativo>-light.webp` e `<aplicativo>-dark.webp` |

Uma mudança visual começa no Perspicio UI e depois vem para `perspicio-ui.css`.

## Comunidade e e-mail

Os links do WhatsApp e do GitHub ficam em `index.html`, na seção `comunidade`. O e-mail institucional ainda não foi definido: coloque o endereço em `contactEmail`, no começo de `assets/js/site.js`, e o botão "Enviar e-mail" aparece no lugar de "Endereço em breve".

Os canais são links comuns: nada do WhatsApp ou do GitHub é carregado antes do clique.

## Trocar uma captura

Salve o arquivo novo em `assets/screens/` com o mesmo nome e ajuste largura e altura em `apps.js`. PMedia, PPDF e PConfig têm só a captura clara, usada nos dois temas.

## Licença

MIT, © 2026 Perspicio OS. A fonte Noto Sans usa a SIL Open Font License (`assets/fonts/LICENSE-NotoSans.txt`).
