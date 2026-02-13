import { ExcelData } from './excel-service';

interface ProcessedData {
  kpiData: {
    receitaTotal: number;
    pedidos: number;
    ticketMedio: number;
  };
  categoriesData: Array<{ name: string; value: number; color: string }>;
  monthlyData: Array<{ month: string; value: number }>;
  topProducts: Array<{ product: string; category: string; month: string; qty: number; value: string }>;
  productQty: Array<{ product: string; qty: number }>;
}

export function processExcelData(
  data: ExcelData[], 
  filterCategory: string = '', 
  filterMonth: string = ''
): ProcessedData | null {
  if (!data || data.length === 0) {
    return null;
  }

  try {
    let totalReceita = 0;
    let totalPedidos = 0;
    
    const categoriesMap = new Map<string, number>();
    const monthsMap = new Map<string, number>();
    const productsMap = new Map<string, { category: string; month: string; qty: number; value: number }>();

    data.forEach((row) => {
      const produto = row['Produto'] || '';
      let categoria = row['Categoria'] || '';
      const mes = row['Mes'] || row['Mês'] || '';
      
      let quantidade = row['Quantidade'] || row['Qtd'] || 0;
      if (typeof quantidade === 'string') {
        quantidade = quantidade.toLowerCase() === 'nan' ? 0 : Number(quantidade);
      }
      quantidade = isNaN(quantidade) ? 0 : Number(quantidade);
      
      let receita = row['Receita'] || row['Valor'] || 0;
      if (typeof receita === 'string') {
        receita = receita.replace('R$', '').replace(/\s/g, '').trim();
        if (receita.includes(',')) {
          receita = receita.replace(/\./g, '').replace(',', '.');
        }
      }
      const valor = Number(receita) || 0;

      if (categoria) {
        categoria = categoria.toUpperCase();
        if (categoria.includes('ASSINATU')) {
          categoria = 'Assinaturas';
        } else if (categoria.includes('SERVICO') || categoria.includes('SERVIÇO')) {
          categoria = 'Serviços';
        } else if (categoria.includes('PRODUTO')) {
          categoria = 'Produtos';
        }
      }

      if (filterCategory && categoria !== filterCategory) {
        return;
      }
      if (filterMonth && mes !== filterMonth) {
        return;
      }

      totalReceita += valor;
      totalPedidos++;

      if (categoria) {
        categoriesMap.set(categoria, (categoriesMap.get(categoria) || 0) + valor);
      }

      if (mes) {
        monthsMap.set(mes, (monthsMap.get(mes) || 0) + valor);
      }

      if (produto) {
        if (!productsMap.has(produto)) {
          productsMap.set(produto, { category: categoria, month: mes, qty: quantidade, value: valor });
        } else {
          const existing = productsMap.get(produto)!;
          existing.qty += quantidade;
          existing.value += valor;
        }
      }
    });

    const ticketMedio = totalPedidos > 0 ? totalReceita / totalPedidos : 0;
    const kpiData = {
      receitaTotal: totalReceita,
      pedidos: totalPedidos,
      ticketMedio: ticketMedio
    };

    const categoryColors: { [key: string]: string } = {
      'Serviços': '#16a085',
      'Produtos': '#2563eb',
      'Assinaturas': '#ea580c'
    };

    const totalCategories = Array.from(categoriesMap.values()).reduce((a, b) => a + b, 0);
    const categoriesData = Array.from(categoriesMap.entries()).map(([name, value]) => ({
      name,
      value: totalCategories > 0 ? (value / totalCategories) * 100 : 0,
      color: categoryColors[name] || '#6b7280'
    }));

    const monthlyData = Array.from(monthsMap.entries())
      .map(([month, value]) => ({ month, value }))
      .sort((a, b) => {
        const monthOrder = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
      });

    const topProducts = Array.from(productsMap.entries())
      .map(([product, data]) => ({
        product,
        category: data.category,
        month: data.month,
        qty: data.qty,
        value: `R$ ${data.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      }))
      .sort((a, b) => {
        const valueA = parseFloat(a.value.replace('R$ ', '').replace(/\./g, '').replace(',', '.'));
        const valueB = parseFloat(b.value.replace('R$ ', '').replace(/\./g, '').replace(',', '.'));
        return valueB - valueA;
      })
      .slice(0, 4);

    const productQty = Array.from(productsMap.entries())
      .map(([product, data]) => ({
        product,
        qty: data.qty
      }))
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 4);

    return {
      kpiData,
      categoriesData,
      monthlyData,
      topProducts,
      productQty
    };

  } catch (error) {
    console.error('Erro ao processar dados:', error);
    throw new Error('Erro ao processar os dados do Excel. Verifique o formato do arquivo.');
  }
}
