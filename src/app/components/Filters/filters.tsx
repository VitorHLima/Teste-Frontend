interface FiltersProps {
  onFilterChange: (category: string, month: string) => void;
  onClearFilters: () => void;
  selectedCategory: string;
  selectedMonth: string;
}

export default function Filters({ onFilterChange, onClearFilters, selectedCategory, selectedMonth }: FiltersProps) {
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange(e.target.value, selectedMonth);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange(selectedCategory, e.target.value);
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow mb-6">
      <h3 className="text-gray-800 font-semibold mb-4">Filtros</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select 
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="border border-gray-300 rounded-md px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todas as categorias</option>
          <option value="Serviços">Serviços</option>
          <option value="Produtos">Produtos</option>
          <option value="Assinaturas">Assinaturas</option>
        </select>
        <div className="flex gap-4 items-center">
          <select 
            value={selectedMonth}
            onChange={handleMonthChange}
            className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os meses</option>
            <option value="Jan">Janeiro</option>
            <option value="Fev">Fevereiro</option>
            <option value="Mar">Março</option>
            <option value="Abr">Abril</option>
            <option value="Mai">Maio</option>
            <option value="Jun">Junho</option>
            <option value="Jul">Julho</option>
            <option value="Ago">Agosto</option>
            <option value="Set">Setembro</option>
            <option value="Out">Outubro</option>
            <option value="Nov">Novembro</option>
            <option value="Dez">Dezembro</option>
          </select>
          <button 
            onClick={onClearFilters}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
          >
            Limpar filtros
          </button>
        </div>
      </div>
    </div>
  );
}
