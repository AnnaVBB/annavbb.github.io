# Portfólio científico — Anna Bertelle

Versão 3: site estático PT-BR / EN / ES, sem dependências de execução. Menu: Início, Sobre, Projetos, Habilidades, Contato. Cinco áreas, tags combináveis, projetos individuais e figuras científicas intercaladas. A seção de artigos foi retirada.

## Visualizar no Windows / VS Code

Extraia o ZIP em uma pasta nova (não misture com uma versão antiga). Abra a pasta `portfolio`, que contém `index.html`. No terminal:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Acesse http://localhost:8000. Não abra `index.html` diretamente pelo explorador: os módulos JavaScript precisam de servidor HTTP. Para parar: Ctrl+C. Se a porta estiver ocupada, use 8001 e acesse o endereço correspondente. Salve alterações e recarregue com Ctrl+F5.

Com Node.js instalado, abra outro terminal na mesma pasta e rode `npm test`. Não precisa instalar pacotes. O teste verifica identificadores, idiomas, categorias, tags, URLs, imagens, blocos e registro dos projetos; não verifica a veracidade científica ou acessibilidade de URLs remotas.

## Adicionar projetos (sem modificar o layout)

1. Crie `projectContent/area/nome-do-projeto/` (sem espaços ou acentos).
2. Copie `templates/project.template.js` para a nova pasta como `data.js`. Preencha os três idiomas; ajuste o `id` para um valor único.
3. Coloque capas e gráficos na mesma pasta. Os caminhos são relativos à raiz do site, por exemplo `projectContent/area/nome-do-projeto/grafico.png` (não relativos ao data.js). Use PNG, WebP, JPG ou SVG confiável.
4. Em `projects.js`, adicione `import novo from './projectContent/nome-do-projeto/data.js';` e acrescente `novo` ao array `projects`.
5. Execute `npm test`, revise o site nos três idiomas e em tela estreita. Faça commit após revisar.

Não edite `app.js`, `styles.css` ou `index.html` para adicionar conteúdos. Os IDs de tags e categorias estão em `content/taxonomy.js`; se precisar de uma nova tag, cadastre os três nomes ali. Categorias múltiplas são permitidas; cada subcategoria deve pertencer a pelo menos uma área selecionada. As tecnologias dos projetos alimentam automaticamente Habilidades. O campo `featured` controla os destaques.

### Campos do projeto

- `title`, `summary`: objetos `{pt,en,es}`. Resumo curto para o card; detalhes em `body`.
- `body`, `methods`, `conclusion`: objetos `{pt:[...],en:[...],es:[...]}` de parágrafos. Os dois últimos são opcionais.
- `github`, `demo`: links HTTPS opcionais (repositório e aplicação interativa).
- `report`, `dataset`: link HTTPS único ou lista de objetos `{label:{pt,en,es},url:"https://..."}` para vários links.
- `resultBlocks`: lista ordenada de subtítulos, parágrafos, notas e figuras. Cada bloco de texto tem `type` (`heading`, `text`, `note`) e `text:{pt,en,es}`; cada `figure` tem `src`, `alt:{pt,en,es}` e `caption:{pt,en,es}`.
- `results`: formato legado de lista de textos traduzidos. Só aparece quando `resultBlocks` está vazio/ausente. `figures`: galeria adicional opcional; deixe vazia se as mesmas imagens já estiverem em `resultBlocks`.

Exemplo de sequência dentro de `resultBlocks`:

```js
{type:'text', text:{pt:'Resultado.', en:'Result.', es:'Resultado.'}},
{type:'figure', src:'projectContent/novo-projeto/grafico.png',
 alt:{pt:'Gráfico de expressão',en:'Expression plot',es:'Gráfico de expresión'},
 caption:{pt:'Figura 1. Expressão.',en:'Figure 1. Expression.',es:'Figura 1. Expresión.'}},
{type:'text', text:{pt:'Interpretação.',en:'Interpretation.',es:'Interpretación.'}}
```

As figuras preservam a proporção e podem ser abertas em tamanho original clicando nelas. As legendas e textos traduzem; textos impressos nos gráficos originais permanecem no idioma da imagem. Textos extensos devem ficar nas páginas internas, não no resumo do card.

## Publicação

Use um repositório dedicado `portfolio`. Envie o conteúdo da pasta `portfolio` (incluindo `.nojekyll`) à raiz do repositório, não uma pasta aninhada. Em Settings > Pages, escolha Deploy from a branch > main > / (root). Ative Enforce HTTPS, quando disponível. O endereço esperado é `https://annavbb.github.io/portfolio/`. Antes de alterar um site publicado, preserve uma cópia/commit da versão anterior e revise a nova versão em uma branch. Para remover arquivos antigos que já estejam no repositório, exclua também `content/articles.js`; subir arquivos novos não apaga arquivos antigos automaticamente.

## Conteúdo e segurança

O primeiro projeto foi preenchido a partir do relatório HTML fornecido (15/06/2026). As sete figuras são as originais do relatório; heatmap e volcano já estavam no ZIP e foram confirmados como idênticos. O relatório tem divergências: 220 vs 215 genes superregulados; PC1 de 62% no texto vs 61% na figura; hipocampo vs córtex na seção de métodos. As ressalvas foram preservadas no conteúdo para revisão. Não houve reexecução da análise. O segundo projeto e os contatos foram preservados; currículo e link do segundo projeto continuam pendentes. O relatório completo não é copiado para o site; há um link externo.

Site estático sem APIs, bibliotecas externas ou formulários. CSP restringe recursos e conexões; os textos são renderizados como texto, não HTML. URLs de imagens são restritas a caminhos locais; links externos HTTPS são validados. Isso reduz riscos, mas não garante segurança absoluta. Não publique credenciais, dados pessoais privados, dados de pesquisa restritos ou SVGs não confiáveis. Tudo que colocar na hospedagem pública pode ser acessado, mesmo se não aparecer no menu. Não armazene o caderno privado de estudos no repositório público. Ative autenticação de dois fatores no GitHub.
