interface ProductQty {
  product: string;
  qty: number;
}

interface QuantityTableProps {
  products: ProductQty[];
}

export default function QuantityTable({ products }: QuantityTableProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">Produto</th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">QTD</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">{item.product}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
