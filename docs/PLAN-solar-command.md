# Plano de Projeto: SolarCommand Dashboard

**Objetivo:** Desenvolver o dashboard "SolarCommand" para gestão de vendas de energia solar (B2B/B2C).
**Stack:** React (Vite), TypeScript, Tailwind CSS, Recharts, Lucide React.
**Idioma:** Português (Brasil).

---

## 🏗️ 1. Configuração e Estrutura (Setup)

### 1.1 Inicialização do Projeto
- **Ação:** Criar projeto Vite + React + TypeScript.
- **Dependências:**
  - `tailwindcss`, `postcss`, `autoprefixer`
  - `lucide-react` (Ícones)
  - `recharts` (Gráficos)
  - `clsx`, `tailwind-merge` (Utilitários de classe)
  - `react-router-dom` (Navegação) -> *Decisão arquitetural: SPA para melhor performance.*
- **Config:** Configurar alias de path (`@/`) no `vite.config.ts` e `tsconfig.json`.

### 1.2 Design System Base (Tailwind)
- **Cores:** Configurar paleta personalizada no `tailwind.config.js`:
  - `zinc-950` (Background)
  - `amber` (Primary/Solar)
  - `emerald`, `rose`, `blue`, `violet`, `orange` (Semânticas)
- **Tipografia:** Configurar fonte **DM Sans**.
- **Base Styles:** Reset CSS e estilos globais para Dark Mode padrão.

---

## 🧩 2. Componentes Core e Layout

### 2.1 UI Kit (Atômicos)
- `Card`: Container padrão com borda sutil e gradiente.
- `Badge/Pill`: Para status e tagueamento.
- `Button`: Variantes Primary (Amber) e Ghost.
- `Tooltip`: Componente customizado para gráficos e infos.

### 2.2 Layout Principal
- **Header (Sticky):**
  - Integração da Marca (Ícone Sol + "SolarCommand").
  - Controles Globais: Toggle "Legendas", Indicador "Modo Demo".
  - Navegação (Tabs): Visão Geral, Funil, Equipe, Marketing.
- **Barra de Filtros:**
  - Componente de filtros combinados (Período, Tipo Cliente, Vendedor, Origem).
  - Estado global de filtros (Context API ou Zustand simples).

---

## 📊 3. Implementação dos Módulos (Abas)

### 3.1 Aba: Visão Geral (Overview)
- **KPI Grid:** Criação de 6 cards principais (Leads, Vendas, Faturamento, etc.).
- **Gráficos de Evolução:**
  - Área (Leads/Propostas/Vendas).
  - Barras (Receita vs Investimento).
- **Comparativo B2B vs B2C:** Cards espelhados com temas de cor distintos.

### 3.2 Aba: Funil & Canais
- **Funil de Vendas:**
  - Componente visual customizado (Barras horizontais com steps).
  - Cálculo de taxas de conversão entre etapas.
- **Canais (Pie Chart):**
  - Gráfico de Donut para distribuição de leads.
  - Lista lateral detalhada com métricas por canal.

### 3.3 Aba: Equipe Comercial
- **Tabela de Performance:**
  - Lista de vendedores com ordenação e destaque (Top Performer).
  - Colunas: Leads, Conversão, Ticket Médio, Meta.
- **Radar Chart:** Comparativo de competências.
- **Visão Individual (Detail View):**
  - Modal ou expansão para ver detalhes de um vendedor específico.

### 3.4 Aba: Marketing
- **KPIs Específicos:** Investimento, CPM, CPC, CPL.
- **Análise de Canais:** Comparativo Google Ads vs Meta Ads.

---

## 💾 4. Dados e Lógica

### 4.1 Camada de Dados (Mock)
- Criar `src/data/mock.ts`:
  - Geradores de dados realistas para métricas (Leads, Vendas, Valores).
  - Estrutura de dados para Vendedores e Canais.
- **Hooks de Acesso:** `useDashboardData()` que respeita os filtros selecionados.

### 4.2 Lógica de Negócio
- Implementar cálculos dinâmicos com `useMemo`:
  - Filtragem por data/tipo.
  - Agregações de totais e médias.

---

## ✅ 5. Verificação e Polimento

### 5.1 Checklist de QA
- [ ] Responsividade (Mobile stack vs Desktop grid).
- [ ] Tema Dark Mode consistente (contraste).
- [ ] Performance de renderização (evitar re-renders nos gráficos).
- [ ] Interatividade (Hover states, transições suaves).

### 5.2 Entregáveis
- Código fonte limpo e tipado.
- Documentação básica de setup (`README.md`).
