interface Product {
  product: string;
  category: string;
  month: string;
  qty: number;
  value: string;
}

interface ProductsTableProps {
  products: Product[];
}

export default function ProductsTable({ products }: ProductsTableProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow mb-6">
      <h3 className="text-gray-800 font-semibold mb-4">Produtos Mais Vendidos</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Produto</th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Categoria</th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Mês</th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Qtd</th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Valor</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">{item.product}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.category}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.month}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.qty}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
