# Funcionalidade: Aba "Gestão de Dados" (Backoffice)

## Contexto
Criação de uma 5ª aba no dashboard SolarCommand para cadastro e edição de dados reais (Leads, Vendedores, Marketing, Metas). Esta aba alimenta todos os indicadores do dashboard.

## Estrutura da Aba
Navegação interna por subdivisões (Tabs/Pills):
1.  **Leads & Oportunidades** (Principal)
2.  **Vendedores**
3.  **Marketing Mensal**
4.  **Metas & Configurações**

---

## 1. Sub-seção: Leads & Oportunidades

### Layout
-   **Topo:** Botão "Novo Lead" (Amber), Busca (Nome, Empresa, Tel), Contadores (Total Mês, Sem Vendedor, Sem atualização > 7 dias).
-   **Tabela:** Listagem ordenada por data (desc). Colunas: Data, Nome, Tipo (B2B/B2C), Fonte, Vendedor, Estágio, Valor, kWp.
-   **Ações:** Edição via Drawer Lateral.

### Formulário de Lead (Drawer)
-   **Info Contato:** Nome*, Telefone*, Email, Empresa (B2B), Cidade*, Estado*.
-   **Classificação:** Tipo (B2B/B2C)*, Fonte*, Vendedor*, Data Entrada*.
-   **Oportunidade:** 
    -   Estágio* (Lead > Qualificado > Orçamento > Negociação > Fechado > Perdido).
    -   Valor (R$)* (Obrigatório se >= Orçamento).
    -   kWp.
    -   Data Fechamento (Se Fechado).
    -   Motivo Perda (Se Perdido).
-   **Obs:** Campo texto livre.

### Regras de Negócio
-   Estágio colorido visualmente.
-   Micro-animação ao salvar "Fechado".
-   Validação de campos obrigatórios condicionais.

---

## 2. Sub-seção: Vendedores

### Layout
-   Grid de Cards. Botão "Novo Vendedor".
-   **Card:** Avatar (Iniciais), Nome, Meta, Status, Micro-stats.

### Formulário
-   Nome*, Iniciais, Email, Telefone, Meta Mensal*, Data Entrada, Ativo (Toggle), Cor Avatar.

### Regras
-   Não excluir vendedor com leads.
-   Opção de desativar e reatribuir leads.

---

## 3. Sub-seção: Marketing Mensal

### Layout
-   Tabela editável (Inline) organizada por mês (Accordion ou Lista).

### Campos (Mês x Canal)
-   Mês Ref, Canal (Google/Meta), Investimento*, Impressões*, Cliques*, Leads*.
-   **Calculados:** CPL, CPC, CTR.

### Regras
-   Validação: Leads <= Cliques.
-   Sem duplicidade Mês+Canal.

---

## 4. Sub-seção: Metas & Configurações

### Layout
-   Formulário geral.

### Campos
-   **Metas Globais:** Faturamento, Vendas (Qtd), Leads (Qtd), Win Rate Alvo, CAC Máximo, Ciclo Alvo.
-   **Configuração:** Janela de Filtro "Todos" (meses), Moeda, Fuso.
-   **Personalização:** Editar Canais de Origem e Estágios do Funil.

---

## Persistência & Integração

### Dados
-   **Storage:** `LocalStorage` (MVP) simulando banco de dados.
-   **Arquitetura:** Context API (`DataContext`) para prover dados para todo o app.
-   **Migração:** Refatorar `useDashboardData` para ler do Contexto e não do Mock estático.

### Ações Globais
-   Exportar JSON.
-   Importar JSON.
-   Limpar Dados Demo.
