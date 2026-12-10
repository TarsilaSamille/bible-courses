# Plano de localização dos cursos para indonésio

O catálogo contém 17 cursos e ainda não oferece conteúdo em indonésio (`id`). A localização deve cobrir os metadados do curso e das lições, títulos, subtítulos, seções, textos, tabelas, vocabulário, exercícios, respostas e dicas.

## Sequência

1. Criar `courses-src/<curso>/<lição>.id.ts` para cada lição, mantendo a mesma estrutura e os mesmos identificadores de `pt`, `en` e `es`.
2. Traduzir primeiro os metadados e as instruções dos exercícios; preservar formas bíblicas, transliterações, lemas e exemplos da língua ensinada.
3. Fazer revisão por falante de indonésio, com atenção a terminologia gramatical consistente e às referências bíblicas da tradução TB.
4. Estender o gerador e o esquema do catálogo para incluir `id`, gerar os 17 cursos e atualizar manifesto, versões de conteúdo e clientes que leem o catálogo.
5. Publicar por curso apenas após revisão linguística e verificação de que toda lição tem os mesmos campos e itens estruturais nas quatro línguas.

## Cursos no escopo

`grc`, `grc-mod`, `heb`, `la`, `es`, `fr`, `de`, `it`, `pt`, `pt-gram`, `ru`, `ar`, `en`, `zh`, `ja`, `ko` e `id`.

`id` já consta no manifesto como curso de indonésio, mas o conteúdo de indonésio está ausente nos 17 cursos. Antes da implementação, definir se ele será idioma de interface/tradução em cada curso ou apenas um curso que ensina indonésio; são escopos diferentes. O catálogo atual lista 17 cursos, conforme a lista acima.
