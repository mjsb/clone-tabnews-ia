<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construído com agentes de IA.

## Testes E2E de rotas

Toda rota (páginas e APIs) precisa de um teste E2E em `tests/` que:

- sobe e acessa o servidor de verdade (não mocka o Next.js);
- acessa o banco de dados de verdade quando a rota depende dele (Postgres local via Docker / CI service).
