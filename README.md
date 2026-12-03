<div align="center">

# 🏭 SysProd V2
### Sistema Inteligente de Gestão, Rastreabilidade e Controle de Produção (Pintura KTL & Logística)

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

<p align="center">
  Plataforma web industrial projetada para controle de fluxo <b>FIFO</b>, rastreabilidade de lotes por etiqueta <b>ZPL / Code 39</b>, gestão de alocação física, auditoria completa de operações e indicadores analíticos em tempo real.
</p>

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Principais Funcionalidades](#-principais-funcionalidades)
- [Controle de Acesso e Perfis (RBAC)](#-controle-de-acesso-e-perfis-rbac)
- [Modo Demonstração (Visitante Sandbox)](#-modo-demonstração-visitante-sandbox)
- [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
- [Stack Tecnológica](#-stack-tecnológica)
- [Instalação e Execução Local](#-instalação-e-execução-local)
- [Configuração do Banco de Dados (Supabase)](#-configuração-do-banco-de-dados-supabase)

---

## 🎯 Sobre o Projeto

O **SysProd V2** nasceu para modernizar e eliminar controles manuais no chão de fábrica, conectando as etapas de **Recebimento/Manuseio**, **Operação de Linha (Pintura KTL)** e **Gestão/Engenharia**. 

Com interface *dark glassmorphism* otimizada para terminais industriais e desktops, o sistema garante que cada lote produzido possua rastreabilidade ponta a ponta — desde a entrada na fila FIFO até a impressão da etiqueta térmica ZPL, alocação física no estoque e eventual quarentena/confinamento.

---

## 🚀 Principais Funcionalidades

| Módulo | Descrição |
| :--- | :--- |
| **📊 Dashboard Analítico (`Gráficos`)** | KPIs em tempo real de volume produzido, acompanhamento de metas diárias/mensais, eficiência por turno, distribuição por modelo/peça e indicadores visuais de desempenho. |
| **⏳ Fila FIFO (`Fila FIFO`)** | Gerenciamento sequencial de lotes aguardando pintura, com consulta automática ao catálogo técnico por *Part Number*, sinalização de **Retrabalho** com motivo obrigatório e priorização operacional. |
| **🎨 Entrada & Impressão ZPL (`Impressão ZPL`)** | Geração automática de código único de rastreio (`#00101`), renderização visual do código de barras **Code 39**, geração de script **ZPL** pronto para impressoras Zebra e transferência automática para o histórico. |
| **📍 Local & Status (`Movimentação`)** | Controle de endereçamento físico em fábrica (corredor, box, rack), divisão parcial de lotes e alteração de status de qualidade (**Apta**, **Confinamento/Quarentena**, **Expedido**). |
| **🗂️ Histórico de Produção (`Histórico`)** | Consulta detalhada de todos os lotes finalizados com filtros avançados por data, código de rastreio, *Part Number*, status de alocação e exportação de relatórios. |
| **🛠️ Equipamentos & Catálogo (`Equipamentos` / `Cadastro`)** | Consulta e manutenção das especificações técnicas de peças, metragem por unidade, racks/equipamentos compatíveis e capacidade padrão por embalagem. |
| **👥 Gestão de Usuários (`Usuários`)** | Cadastro, ativação/redefinição de credenciais e controle hierárquico de permissões por matrícula (**GMIN**). |
| **🛡️ Logs de Auditoria (`Logs do Sistema`)** | Rastreabilidade completa de ações críticas do sistema (login, falhas de autenticação, lançamentos, impressões, exclusões e alterações de metas) com filtros por módulo, criticidade e exportação CSV. |

---

## 🔐 Controle de Acesso e Perfis (RBAC)

O sistema implementa controle de acesso baseado em cargos (**RBAC**) vinculado à matrícula corporativa (`GMIN`):

| Perfil | Permissão de Acesso | Escopo Operacional |
| :--- | :--- | :--- |
| **`MANUSEIO`** | Operacional Logístico | Lançamento na Fila FIFO, movimentação de estoque, endereçamento físico e status de lote. |
| **`OPERADOR`** | Operacional de Linha | Execução da Fila FIFO, geração/impressão de etiquetas ZPL e consulta de histórico. |
| **`GESTAO`** | Supervisão & Engenharia | Acesso completo aos dashboards, metas, histórico, cadastros técnicos e gestão de operadores/manuseio. |
| **`DEV`** | Administração Total | Acesso irrestrito a todos os módulos, gestão de contas `GESTAO`/`DEV` e visualização dos **Logs de Auditoria**. |
| **`VISITANTE`** | Demonstração Isolada | Acesso total às funcionalidades (incluindo Logs) em **modo Sandbox**, 100% desconectado do banco de dados de produção. |

---

## 🧪 Modo Demonstração (Visitante Sandbox)

Para avaliação de portfólio e apresentações sem risco de alterar dados reais de fábrica, o **SysProd V2** conta com um ambiente **Sandbox** nativo:

- **GMIN:** `123456789`
- **Senha:** `123`

> **Como funciona o isolamento:** Ao entrar com as credenciais de visitante, o sistema bloqueia todas as requisições de leitura e escrita ao Supabase, carrega um conjunto realista de peças, lotes na fila FIFO, histórico e movimentações em memória, e registra todas as ações realizadas durante a sessão ao vivo na aba **Logs do Sistema**. Ao recarregar a página, o estado volta limpo sem persistir nada no servidor.

---

## 📁 Arquitetura e Estrutura de Pastas

```text
sysprod-v2/
├── index.html                  # Ponto de entrada HTML e metadados
├── package.json                # Dependências e scripts de build
├── tailwind.config.js          # Configuração de temas, cores e animações
├── vite.config.ts              # Configuração do bundler Vite
└── src/
    ├── main.tsx                # Inicialização da aplicação React
    ├── index.css               # Estilos globais e ajustes de inputs
    ├── App.tsx                 # Orquestrador de estado, rotas, RBAC e modo Sandbox
    ├── components/             # Componentes reutilizáveis de UI
    │   ├── AppBrandBadge.tsx   # Identidade visual do sistema
    │   ├── Code39Barcode.tsx   # Gerador SVG de código de barras Code 39
    │   ├── CustomDropdown.tsx  # Seletor customizado acessível
    │   ├── KineticGrid.tsx     # Background dinâmico interativo
    │   └── SidebarNav.tsx      # Navegação lateral responsiva com controle de perfil
    ├── services/
    │   └── supabaseApi.ts      # Camada de integração REST/Client com Supabase
    ├── utils/
    │   ├── projectZip.ts       # Utilitários de exportação
    │   └── sanitize.ts         # Sanitização e validação de entradas
    └── views/                  # Telas e módulos funcionais
        ├── LoginView.tsx       # Autenticação por GMIN com bloqueio de tentativas
        ├── GraficosView.tsx    # Dashboard gerencial e indicadores KPI
        ├── FilaFifoView.tsx    # Controle de fila de entrada e retrabalho
        ├── EntradaPinturaView.tsx # Apontamento e baixa de produção
        ├── ImpressaoZplView.tsx   # Geração de etiquetas térmicas ZPL
        ├── MovimentacaoView.tsx   # Alocação física e status de qualidade
        ├── HistoricoView.tsx      # Consulta e auditoria de lotes produzidos
        ├── EquipamentosView.tsx   # Catálogo de racks e dispositivos
        ├── CadastroView.tsx       # Manutenção de Part Numbers e parâmetros
        ├── UsuariosListaView.tsx  # Administração de usuários e cargos
        └── LogsView.tsx           # Painel de auditoria de eventos (DEV / Visitante)
```

---

## 🛠️ Stack Tecnológica

- **Frontend:** React 18 + TypeScript
- **Estilização:** Tailwind CSS + Lucide Icons
- **Gráficos & Visualização:** Recharts / Componentes SVG customizados
- **Build Tool:** Vite
- **Backend / BaaS:** Supabase (PostgreSQL + Row Level Security)
- **Automação Industrial:** Geração nativa de comandos **ZPL (Zebra Programming Language)** e código de barras **Code 39**

---

## 💻 Instalação e Execução Local

### 1. Pré-requisitos
- **Node.js** `18.x` ou superior
- **npm** ou **yarn**

### 2. Clonar e instalar dependências
```bash
# Acesse a pasta do projeto
cd sysprod-v2

# Instale as dependências
npm install
```

### 3. Configurar variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto `sysprod-v2/` com as credenciais do seu projeto Supabase (opcional caso utilize apenas o **Modo Visitante**):

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### 4. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse no navegador: `http://localhost:5173`

---

## 🗄️ Configuração do Banco de Dados (Supabase)

Para operar em modo de produção conectado ao Supabase, certifique-se de que as tabelas principais (`Base_Usuarios`, `Base_Fila_Fifo`, `Base_Historico`, `Base_Movimentacao`, `Dash_GM` e `Base_Logs`) estejam criadas.

### Script SQL para a tabela de Auditoria (`Base_Logs`)

```sql
CREATE TABLE IF NOT EXISTS public."Base_Logs" (
  "ID" uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  "DATA_HORA" text NOT NULL,
  "CRIADO_EM" timestamptz DEFAULT now() NOT NULL,
  "GMIN" text NOT NULL,
  "CARGO" text NOT NULL,
  "MODULO" text NOT NULL,
  "ACAO" text NOT NULL,
  "DETALHES" text NOT NULL,
  "NIVEL" text DEFAULT 'info' NOT NULL
);

ALTER TABLE public."Base_Logs" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir insert logs anon"
  ON public."Base_Logs" FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Permitir select logs anon"
  ON public."Base_Logs" FOR SELECT TO anon, authenticated USING (true);
```

---

<div align="center">
  <sub>Desenvolvido para excelência operacional, rastreabilidade industrial e tomada de decisão orientada por dados.</sub>
</div>
```

O `README.md` está pronto no editor ao lado com badges, índice navegável, tabela de módulos, matriz de permissões RBAC, instruções do modo visitante sem banco de dados, árvore de diretórios e o script SQL do Supabase. Caso queira adicionar capturas de tela, links de deploy ou personalizar o nome do autor/empresa, é só avisar!