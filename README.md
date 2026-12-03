# 🏭 SysProd V2 — Plataforma Inteligente de Gestão e Rastreabilidade Industrial

> **Controle operacional ponta a ponta para linhas de produção e pintura industrial (KTL), com rastreabilidade em tempo real, gestão de fila FIFO, emissão de etiquetas ZPL e inteligência gerencial.**

---

## 📋 Índice

* [Visão Geral do Produto](#-visão-geral-do-produto)
* [Por que adotar o SysProd V2?](#-por-que-adotar-o-sysprod-v2)
* [Módulos e Recursos](#-módulos-e-recursos)
* [Perfis de Acesso e Governança](#-perfis-de-acesso-e-governança)
* [Acesso ao Ambiente de Demonstração](#-acesso-ao-ambiente-de-demonstração)
* [Fluxo Operacional no Chão de Fábrica](#-fluxo-operacional-no-chão-de-fábrica)

---

## 🎯 Visão Geral do Produto

O **SysProd V2** é uma solução desenvolvida para digitalizar e integrar toda a operação fabril — conectando **Logística / Manuseio**, **Operação de Linha** e **Gestão Industrial** em um único ecossistema visual de alta performance.

Projetado para eliminar planilhas paralelas, falhas de comunicação entre turnos e perda de rastreabilidade de lotes, o sistema acompanha cada item desde a entrada na fila de produção até a expedição final, garantindo conformidade de qualidade e visibilidade imediata dos indicadores de desempenho.

---

## 💡 Por que adotar o SysProd V2?

* **Rastreabilidade Unitária e por Lote:** Cada lote recebe uma identificação única vinculada a código de barras industrial, histórico de movimentação e status de qualidade.
* **Redução de Retrabalho e Paradas:** Controle rigoroso de prioridade **FIFO** (*First-In, First-Out*) com sinalização clara de peças em retrabalho ou quarentena.
* **Padronização de Etiquetagem Térmica:** Geração instantânea de etiquetas industriais compatíveis com impressoras térmicas (padrão Zebra), evitando erros manuais de identificação.
* **Decisões Baseadas em Dados:** Painéis analíticos em tempo real com acompanhamento de metas, produtividade por turno e distribuição de volume por modelo.
* **Governança e Auditoria Completa:** Registro detalhado de todas as ações críticas realizadas na plataforma, assegurando conformidade operacional.

---

## 🚀 Módulos e Recursos

| Módulo | Finalidade Operacional |
| :--- | :--- |
| **📊 Dashboard Gerencial (`Gráficos`)** | Visão consolidada de KPIs de produção, atingimento de metas diárias e mensais, ritmo operacional por turno e distribuição por família de peças. |
| **⏳ Gestão de Fila (`Fila FIFO`)** | Organização sequencial dos lotes aguardando processamento, com consulta automática de especificações técnicas por *Part Number* e tratamento dedicado para itens de retrabalho. |
| **🏷️ Identificação & Etiquetas (`Impressão ZPL`)** | Emissão rápida de etiquetas térmicas industriais com código de rastreio exclusivo e código de barras integrado para leitura imediata no chão de fábrica. |
| **📍 Endereçamento & Qualidade (`Local & Status`)** | Controle exato da localização física em estoque (corredores, boxes e racks), desmembramento parcial de lotes e gestão de status (**Apta**, **Confinamento/Quarentena**, **Expedido**). |
| **🗂️ Histórico de Produção (`Histórico`)** | Rastreamento completo de lotes finalizados com busca avançada por período, código de rastreio, *Part Number*, status e exportação de relatórios. |
| **🛠️ Catálogo Técnico (`Equipamentos` & `Cadastro`)** | Consulta e gestão de parâmetros de peças, dispositivos/racks compatíveis, capacidade padrão por embalagem e metragem técnica. |
| **👥 Controle de Equipe (`Usuários`)** | Administração centralizada de colaboradores, matrículas operacionais e níveis de permissão por função. |
| **🛡️ Trilha de Auditoria (`Logs do Sistema`)** | Monitoramento contínuo de eventos e ações realizadas no sistema, com filtros por área, nível de criticidade e exportação para auditoria. |

---

## 🔐 Perfis de Acesso e Governança

A plataforma segmenta a visualização e as permissões de acordo com a responsabilidade de cada colaborador na operação:

| Perfil | Área de Atuação | Permissões Principais |
| :--- | :--- | :--- |
| **`MANUSEIO`** | Logística & Movimentação | Abastecimento da Fila FIFO, movimentação física de materiais, endereçamento em estoque e atualização de status de lote. |
| **`OPERADOR`** | Operação de Linha | Execução da Fila FIFO, apontamento de produção, emissão de etiquetas térmicas e consulta de histórico. |
| **`GESTAO`** | Supervisão & Engenharia | Acesso completo aos indicadores gerenciais, definição de metas, histórico consolidado, cadastros técnicos e gestão da equipe operacional. |
| **`DEV`** | Administração da Plataforma | Controle total de configurações, governança de acessos e auditoria completa de eventos do sistema. |

---

## 🧪 Acesso ao Ambiente de Demonstração

Para conhecer e testar todos os recursos do **SysProd V2** de forma interativa, utilize as credenciais de visitante abaixo na tela de login:

* **Matrícula (GMIN):** `123456789`
* **Senha:** `123`

> **Nota sobre o Ambiente de Demonstração:** O perfil de visitante libera acesso completo a todos os módulos da plataforma — incluindo o painel analítico, operação de fila, emissão de etiquetas, movimentação de estoque e logs de auditoria — em um **ambiente isolado de simulação**. Todas as ações realizadas durante a visita podem ser testadas livremente sem afetar operações reais.

---

## 🔄 Fluxo Operacional no Chão de Fábrica

1. **Entrada na Fila (`Fila FIFO`):** A logística registra o *Part Number* e a quantidade do lote, definindo a ordem de entrada na linha.
2. **Processamento e Etiquetagem (`Impressão ZPL`):** O operador realiza o apontamento e imprime a etiqueta térmica com código único de rastreio.
3. **Endereçamento e Liberação (`Local & Status`):** O lote produzido é alocado em seu endereço físico e classificado conforme inspeção de qualidade (**Apta** ou **Confinamento**).
4. **Acompanhamento e Auditoria (`Gráficos`, `Histórico` e `Logs`):** A gestão acompanha o cumprimento das metas em tempo real e audita todo o ciclo produtivo.