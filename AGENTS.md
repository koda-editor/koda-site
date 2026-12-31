# AGENTS.md: regras do `koda-site`

Regras para qualquer pessoa ou agente de IA que mude este repositório. A governança do editor fica no `AGENTS.md` do [koda-edit](https://github.com/koda-editor/koda-edit).

---

## 1. Limites do repositório

- Só a página e os testes dela. Nenhum código Rust, binário do editor ou cópia da documentação técnica.
- `site/` é publicado como está. Não adicione etapa de build, framework ou dependência de execução sem um ADR.
- Nenhuma requisição a outro servidor: sem análise de visitas, fonte remota, CDN ou pixel.

## 2. Conteúdo

- Todo texto visível tem português (no HTML) e inglês (`data-en`, `data-en-label` ou `data-only`).
- Só afirme o que existe na `main` do `koda-edit`. Recurso opcional deve aparecer como opcional.
- Número de desempenho precisa de um relatório em `docs/benchmarks` do editor.
- A demonstração diz o que é simulado. Não invente depoimentos, números de usuários ou logotipos.

## 3. Movimento e acesso

- Animar `transform` e `opacity`. O que está parado ou fora da tela não gasta quadro.
- Toda cena de rolagem funciona nos dois sentidos.
- Com `prefers-reduced-motion`, a página vai direto ao resultado.
- Tudo funciona por teclado, com foco visível, e nada rola para o lado em 375 px.

## 4. Antes de abrir um PR

```bash
cd tests && npm ci && npm test
```

Mudou o visual? Coloque no PR uma imagem no tamanho de computador e outra no de celular.
