# Correções dos cursos

```bash
bun install
bun run apply-correcoes-cursos <arquivo.json|pasta> --dry-run     # só mostra
bun run apply-correcoes-cursos <arquivo.json|pasta> --no-publish  # corrige aqui
bun run apply-correcoes-cursos <arquivo.json|pasta>               # corrige e publica
```

Um JSON por curso. Com uma correção recusada, nada é gravado.

```json
{
  "schema": "scriptorium-course-fixes/1",
  "curso": "id",
  "aplicar": [
    { "licao": 11, "campo": "body",
      "de": { "pt": "{di- + IEnumerator}" }, "para": { "pt": "{di- + buat}" } },
    { "licao": 4, "campo": "exercises[0].answer", "de": "sedan", "para": "sedang" },
    { "licao": 11, "campo": "exercise.explanation",
      "valor": { "pt": "…", "en": "…", "es": "…" } },
    { "licao": 6, "campo": "vocab[3]", "remover": true },
    { "op": "equilibrar" }
  ]
}
```

- `campo`: caminho igual ao do JSON publicado (`body`, `vocab[2].gloss`,
  `exercise.options[1]`, `exercises[0].prompt`, `tables[0].rows[1][2]`), contando do zero.
- `de`/`para`: troca um trecho. Texto simples vale para os três idiomas; `{pt,en,es}`
  mexe só nos idiomas citados. O trecho tem que aparecer uma vez só; se for para
  trocar todos, `"todas": true`.
- `valor`: põe o campo inteiro, ou cria o que falta (um item novo entra no fim da lista).
- `remover`: tira o campo ou o item. Os índices seguintes andam: remova do fim para o começo.
- `equilibrar`: espalha as respostas certas dos exercícios de múltipla escolha.
- Aplicar o mesmo arquivo de novo não muda nada (menos `remover` de item de lista).

Campos opcionais: `explanation` no exercício (aparece depois da resposta) e
`bibleRef` na lição.
