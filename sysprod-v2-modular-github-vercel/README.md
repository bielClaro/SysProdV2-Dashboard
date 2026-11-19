# SysProd V2 — Arquitetura Modular

Sistema industrial de controle de pintura KTL (ELPO), Fila FIFO, emissão de etiquetas Zebra ZPL e rastreabilidade de localização/confinamento integrado ao Supabase.

## Estrutura de Pastas (Padrão Mercado)

```text
src/
├── config/          # Chaves e endpoints do Supabase (com suporte a .env)
├── types/           # Interfaces e tipagens TypeScript do domínio
├── services/        # Camada de acesso a dados (Base_DashGM, Base_Hist, Base_FilaFIFO, Auth RPC)
├── utils/           # Funções puras (sanitização, datas, gerador ZPL)
├── components/      # Componentes de UI reutilizáveis (Sidebar, Dropdown, Barcode, KineticGrid)
├── views/           # Telas isoladas por domínio funcional
├── App.tsx          # Orquestrador de autenticação, navegação e estado global
└── main.tsx         # Ponto de entrada React
```

## Deploy Rápido (GitHub + Vercel)

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. O framework **Vite** será detectado automaticamente (`npm run build` → `dist`).
4. (Opcional) Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` nas variáveis de ambiente da Vercel.
