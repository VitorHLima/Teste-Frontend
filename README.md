# Mini Dashboard de Vendas

Dashboard para visualizar dados de vendas importados de arquivos Excel.

## Funcionalidades

- Importação de arquivos Excel (.xlsx, .xls, .csv) via drag & drop
- KPIs: Receita total, pedidos e ticket médio
- Gráficos de pizza (categorias) e barras (meses)
- Tabelas de produtos mais vendidos
- Filtros por categoria e mês

## Como rodar

npm install
npm run dev

Abre em `http://localhost:3000`

## Formato do Excel

Colunas necessárias: **Produto**, **Categoria** (ASSINATURAS/SERVICOS/PRODUTOS), **Mes**, **Quantidade**, **Receita**

## Estrutura do projeto

```
src/app/
  ├── components/
  │   ├── Card/           # Cards dos KPIs
  │   ├── Chats/          # Gráficos (pizza e barra)
  │   ├── DragDrop/       # Upload de arquivo
  │   ├── Filters/        # Filtros de categoria e mês
  │   ├── Header/         # Cabeçalho
  │   ├── Modal/          # Modal de importação
  │   └── Tables/         # Tabelas de produtos
  ├── services/
  │   ├── data-processor.ts  # Processamento de dados
  │   └── excel-service.tsx  # Leitura de Excel
  └── page.tsx            # Página principal
```

## Stack

Next.js 14, React, TypeScript, Tailwind CSS, Recharts, xlsx

