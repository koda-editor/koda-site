# Publicação

A página está em [koda-editor.vercel.app](https://koda-editor.vercel.app), no projeto `koda-editor` do Vercel. O diretório publicado é `site/`; os cabeçalhos de segurança ficam em `vercel.json`.

Não há deploy automático: a `main` só vai para o ar quando alguém publica.

## Publicar uma mudança

Requisito: acesso ao projeto no Vercel. Na primeira vez, rode `vercel link` e escolha `koda-editor`.

```bash
vercel deploy --prod
```

Depois, teste a página publicada:

```bash
cd tests
SITE_URL=https://koda-editor.vercel.app npx playwright test --workers=2
```

## Antes de publicar

- [ ] Os testes passaram na CI, inclusive no Safari.
- [ ] As medições da seção de velocidade batem com `docs/benchmarks` do editor.
- [ ] Os comandos da seção "Compile e abra" funcionam em um clone limpo, com e sem `--features agents`.

## Se o endereço mudar

Troque `koda-editor.vercel.app` em `site/index.html`, `README.md` e nesta página, no perfil da organização e nos repositórios.
