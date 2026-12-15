# Yasmin Damha — Arquitetura e Interiores

Proposta independente de redesign do site de Yasmin Damha, arquiteta em São Carlos (SP), feita com [TanStack Start](https://tanstack.com/start) e React. Todas as páginas são pré-renderizadas como HTML estático.

![Prévia do site](docs/preview.jpg)

## Rodar localmente

Requer Node 24+ e pnpm.

```bash
pnpm install
pnpm dev        # servidor de desenvolvimento
pnpm build      # gera o site estático em dist/client
pnpm typecheck
pnpm test
```

## Publicar

`pnpm build` pré-renderiza a página inicial e as 16 páginas de projeto (`/projeto/<slug>`) em `dist/client`. Essa pasta pode ser servida por qualquer hospedagem estática.

## Estrutura

- `src/projects.ts` organiza os projetos, as categorias, as descrições e os textos alternativos. A lista `featuredSlugs` controla os destaques. Em cada projeto, `first` define a sequência inicial da galeria e o primeiro número escolhe a capa; as demais fotos entram em ordem numérica.
- `src/routes/index.tsx` é a página inicial: destaques, índice de projetos com filtros, escritório e contato.
- `src/routes/projeto.$slug.tsx` é a página de cada projeto, com a galeria completa.
- `src/components/` contém o layout, a galeria, a seção do escritório e os ícones.
- `src/styles.css` define a tipografia, as cores e a adaptação a diferentes tamanhos de tela.
- `public/assets/` guarda as fotos dos projetos (`projetos/<slug>/NN.webp` e miniaturas `NN-mini.webp`), a marca e as fontes.

## Contato

O formulário abre uma conversa no WhatsApp do escritório com a mensagem pronta para revisão. O site não salva os dados do formulário.

## Origem do material

O logotipo, o retrato, as informações do escritório e as imagens dos projetos vêm do [site de Yasmin Damha](https://www.yasmindamha.com.br/). Os créditos e direitos das imagens permanecem com seus titulares. As descrições e categorias são propostas editoriais para revisão do escritório. As fontes Newsreader e DM Sans vêm do Fontsource e acompanham suas licenças em `public/assets/fonts/`.
