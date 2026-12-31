<p align="center"><img src="site/img/koda.svg" alt="Koda" width="96"></p>

# koda-site

Página do [Koda](https://github.com/daniyusk/koda-edit), um editor de código nativo e aberto feito em Rust. Em português e inglês, com um editor que funciona dentro da própria página.

<p align="center"><img src="media/inicio.jpg" alt="Início da página do Koda, com o título Código gigante, editor leve" width="100%"></p>

> **Ainda não publique.** A página mostra os Agentes, que só chegam à `main` do editor com os PRs [koda-edit#15](https://github.com/daniyusk/koda-edit/pull/15) e [koda-edit#16](https://github.com/daniyusk/koda-edit/pull/16). Veja [docs/publicacao.md](docs/publicacao.md).

---

## Ver a página

Requisito: Python 3. Não há instalação nem etapa de build.

```bash
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

Abra `http://127.0.0.1:4173/?lang=pt` ou `http://127.0.0.1:4173/?lang=en`.

---

## Estrutura

```text
koda-site/
├── site/                      # Tudo o que vai para o ar
│   ├── index.html             # Conteúdo nos dois idiomas (português no texto, inglês em data-en)
│   ├── css/                   # Um arquivo por seção, sobre base.css
│   ├── js/                    # Um arquivo por seção, sobre base.js
│   ├── fonts/                 # Anybody e Instrument Sans, com as licenças OFL
│   └── img/                   # Marca do Koda
├── tests/                     # Playwright (Firefox, Chromium, WebKit) e Safari nativo
├── docs/
│   ├── architecture/          # ADRs do site
│   └── publicacao.md          # O que conferir antes de publicar
├── AGENTS.md                  # Regras para quem escreve código aqui
└── media/                     # Imagens deste README
```

| Seção | CSS | JavaScript |
| --- | --- | --- |
| Abertura | `stage.css` | `stage.js`, `glyphs.js` |
| Pode mexer (editor de demonstração) | `workspace.css` | `workspace.js`, `editor.js`, `buffer.js` |
| Agentes da demonstração | `agents.css` | `agents.js`, `agents-script.js` |
| Velocidade | `speed.css` | `speed.js` |
| Privacidade | `privacy.css` | `privacy.js` |
| Do seu jeito | `tune.css` | `tune.js` |
| Tráfego, janela e terminal | `quiet.css` | `quiet.js` |

---

## Princípios

- **Sem framework e sem build:** HTML, CSS e JavaScript. O que está em `site/` é o que vai para o ar.
- **Sem rastreamento:** nenhum script, fonte ou imagem vem de outro servidor.
- **Honesto:** o editor funciona de verdade; o terminal e o agente usam respostas prontas, e a página diz isso.
- **Números com fonte:** as medições vêm de [docs/benchmarks](https://github.com/daniyusk/koda-edit/tree/main/docs/benchmarks) no repositório do editor.

---

## Testes

```bash
cd tests
npm ci
npx playwright install --only-shell chromium firefox webkit
npm test
```

O passo a passo para Safari e aparelho físico está em [tests/README.md](tests/README.md).

---

## Contribuir

Leia [CONTRIBUTING.md](CONTRIBUTING.md) e [AGENTS.md](AGENTS.md). As decisões ficam em [docs/architecture](docs/architecture).

---

## Licença

**MPL-2.0**, a mesma do editor. Veja [LICENSE](LICENSE). As fontes Anybody e Instrument Sans usam a SIL Open Font License 1.1, com os textos em `site/fonts/`.
