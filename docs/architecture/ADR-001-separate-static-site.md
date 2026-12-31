# ADR-001: Site em Repositório Próprio, Estático e Sem Build

- **Status:** Aceito
- **Data:** 2026-12-30
- **Relacionado:** ADR-014 do `koda-edit` (seção 6)

---

## 1. Contexto

A página nasceu dentro do `koda-edit`, nos PRs #9 a #14. O ADR-014 do editor registrou que ela não deve ficar no repositório Rust: traz `package-lock.json`, Playwright e Selenium para a CI do editor e prende os textos da página às versões do programa.

---

## 2. Decisões

1. **Repositório próprio.** Os seis commits dos PRs #9 a #14 foram trazidos com autor, data e mensagem. O conteúdo de `site/` e `tests/site/` era idêntico ao da branch `feat/site-scroll-wave` (`1579132`) no momento da migração.
2. **Página estática.** `site/` é publicado como está, sem framework, build ou dependência de execução.
3. **Testes em `tests/`.** O Node.js serve só para o Playwright.
4. **Agentes como opcionais.** A página informa `--features agents`, conforme o ADR-014 do editor.

---

## 3. Consequências

- O editor volta a ter apenas o workspace Rust.
- Uma mudança no editor que afete a página precisa de um PR aqui.
- Os PRs #9 a #14 do `koda-edit` podem ser fechados sem merge.
