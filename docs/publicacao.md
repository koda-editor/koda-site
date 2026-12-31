# Publicação

O diretório publicado é `site/`. Não há deploy automático e o endereço ainda não foi escolhido.

## Antes da primeira publicação

- [ ] Os PRs koda-edit#15 e koda-edit#16 estão na `main` do editor.
- [ ] O link "Guia dos Agentes" do rodapé abre (`docs/AGENTS-IA.md` na `main` do editor).
- [ ] Os comandos da seção "Compile e abra" foram executados em um clone limpo, com e sem `--features agents`.
- [ ] As medições da seção de velocidade ainda batem com `docs/benchmarks` do editor.
- [ ] Os testes passaram na CI, inclusive no Safari.

## Se o editor mudar de endereço

O GitHub redireciona o endereço antigo depois de uma transferência. Mesmo assim, troque `daniyusk/koda-edit` em `site/index.html`, `README.md`, `AGENTS.md`, `CONTRIBUTING.md` e `docs/`.
