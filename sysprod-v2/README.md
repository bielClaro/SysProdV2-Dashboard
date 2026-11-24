# SysProd V2 Dashboard — Pintura KTL (GM Mogi das Cruzes)

Projeto modular em React, TypeScript, Vite e Tailwind CSS pronto para desenvolvimento local e deploy na Vercel.

## Estrutura
- `src/context/DashboardContext.tsx`: Estado global, fila FIFO, calculos de ELPO (m³) e perfis operacionais.
- `src/views/`: Visao Geral, Cadastro de Pecas, Fila FIFO & Etiquetas ZPL, Empilhadeira (Top 10), Analises & ELPO e Historico.
- `src/utils/zpl.ts`: Gerador de etiquetas Zebra ZPL.
- `src/utils/exportExcel.ts`: Exportacao de fila e historico para `.xlsx`.
