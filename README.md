
# ☀️ SolarCommand - Dashboard Comercial Avançado

O **SolarCommand** é uma plataforma de inteligência de negócios desenvolvida para facilitar a gestão comercial e operacional de empresas de energia solar. Ele centraliza métricas de vendas, equipe, marketing e dados em um painel responsivo e intuitivo.

## 🚀 Funcionalidades Principais

### 1. 📊 Visão Geral (Dashboard)
- **KPIs em Tempo Real**: Faturamento, Leads, Conversão, Ticket Médio.
- **Gráficos Interativos**: Evolução de vendas, projeções vs meta.
- **Filtros Dinâmicos**: Por período, vendedor, origem do lead e tipo de cliente (B2B/B2C).

### 2. 📋 Pipeline Kanban (Novo!)
- **Gestão Visual de Leads**: 6 colunas de estágio (Lead -> Fechado/Perdido).
- **Drag & Drop**: Arraste cards para atualizar o status instantaneamente.
- **Edição Rápida**: Gaveta lateral para editar leads sem sair da tela.
- **Sistema de Tags**: Etiquetas personalizadas (Quente, Morno, Urgente).
- **Indicadores de Estagnação**: Alertas visuais para leads parados há muito tempo.

### 3. 👥 Gestão de Equipe
- **Ranking de Vendedores**: Gamificação com avatares e medalhas.
- **Metas Individuais**: Acompanhamento de performance por vendedor.

### 4. 📈 Marketing e Funil
- **Análise de Canais**: ROI por canal (Google, Meta, Indicação).
- **Funil de Vendas**: Taxas de conversão entre etapas.

### 5. 🛠 Painel Administrativo
- **Gestão de Usuários**: Criação e edição de usuários com níveis de acesso.
- **Controle de Permissões**: Defina quais abas cada vendedor pode acessar.
- **Configurações Globais**: Metas da empresa e parâmetros do sistema.

## 🛠 Tecnologias Utilizadas

- **Frontend**: React + TypeScript + Vite
- **UI/UX**: Tailwind CSS + Shadcn/ui + Lucide Icons + Recharts
- **Drag & Drop**: @dnd-kit/core
- **Backend/Auth**: Supabase (Auth + Database + RLS)
- **Estado**: Context API + LocalStorage (Persistência Híbrida)

## 📦 Como Instalar e Rodar

1. **Clone o repositório**
   ```bash
   git clone https://github.com/leaderaperformance-max/facil-solar.git
   cd facil-solar
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**
   Crie um arquivo `.env.local` na raiz com suas credenciais Supabase:
   ```env
   VITE_SUPABASE_URL=sua_url_supabase
   VITE_SUPABASE_ANON_KEY=sua_anon_key_supabase
   ```

4. **Rode o projeto**
   ```bash
   npm run dev
   ```

---

Desenvolvido com ❤️ pela equipe SolarCommand.
