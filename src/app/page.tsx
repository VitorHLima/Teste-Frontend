"use client";

import Card from './components/Card/card';
import BarChartComponent from './components/Chats/bar-chart';
import PieChartComponent from './components/Chats/pie-chart';
import Header from './components/Header/header';
import Filters from './components/Filters/filters';
import ProductsTable from './components/Tables/products-table';
import QuantityTable from './components/Tables/quantity-table';
import { useState } from 'react';
import Modal from './components/Modal/modal';
import { ExcelData } from './services/excel-service';
import { processExcelData } from './services/data-processor';

export default function Home() {
  const [modal, setModal] = useState(false);
  const [importedData, setImportedData] = useState<ExcelData[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');

  const [kpiData, setKpiData] = useState({
    receitaTotal: 0,
    pedidos: 0,
    ticketMedio: 0
  });

  const [categoriesData, setCategoriesData] = useState<Array<{ name: string; value: number; color: string }>>([]);
  const [monthlyData, setMonthlyData] = useState<Array<{ month: string; value: number }>>([]);
  const [topProducts, setTopProducts] = useState<Array<{ product: string; category: string; month: string; qty: number; value: string }>>([]);
  const [productQty, setProductQty] = useState<Array<{ product: string; qty: number }>>([]);
  

  const handleImportDataExcel = () => {
    setModal(true);
  };

  const handleCloseModal = () => {
    setModal(false);
  };

  const handleDataImported = (data: ExcelData[]) => {
    setImportedData(data);
    console.log('Dados recebidos do Excel:', data);
    updateDashboard(data, '', '');
  };

  const handleFilterChange = (category: string, month: string) => {
    setSelectedCategory(category);
    setSelectedMonth(month);
    if (importedData) {
      updateDashboard(importedData, category, month);
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedMonth('');
    if (importedData) {
      updateDashboard(importedData, '', '');
    }
  };

  const updateDashboard = (data: ExcelData[], filterCategory: string = '', filterMonth: string = '') => {
    try {
      const result = processExcelData(data, filterCategory, filterMonth);
      
      if (!result) {
        clearData();
        return;
      }

      setKpiData(result.kpiData);
      setCategoriesData(result.categoriesData);
      setMonthlyData(result.monthlyData);
      setTopProducts(result.topProducts);
      setProductQty(result.productQty);
    } catch (error) {
      alert('Erro ao processar os dados do Excel. Verifique o formato do arquivo.');
      clearData();
    }
  };

  const clearData = () => {
    setImportedData(null);
    setSelectedCategory('');
    setSelectedMonth('');
    setKpiData({ receitaTotal: 0, pedidos: 0, ticketMedio: 0 });
    setCategoriesData([]);
    setMonthlyData([]);
    setTopProducts([]);
    setProductQty([]);
  };

  return (
    <>
    <div className="min-h-screen bg-gray-50 p-4">
      <Header />

      {/* KPI Cards */}
      <div className="flex flex-row w-full gap-4 mb-6">
        <Card 
          title="Receita Total" 
          value={kpiData.receitaTotal > 0 
            ? `R$ ${kpiData.receitaTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : 'R$ 0,00'
          } 
        />
        <Card 
          title="Pedidos" 
          value={kpiData.pedidos.toString()} 
        />
        <Card 
          title="Ticket Médio" 
          value={kpiData.ticketMedio > 0 
            ? `R$ ${kpiData.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : 'R$ 0,00'
          } 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PieChartComponent data={categoriesData} />
        <BarChartComponent data={monthlyData} />
      </div>

      <Filters 
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        selectedCategory={selectedCategory}
        selectedMonth={selectedMonth}
      />

      {/* BUTTONS */}
      <div className="flex flex-row gap-4 mb-6 justify-end">
        <button 
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition-colors"
          onClick={clearData}
        >
          Limpar Dados
        </button>
        <button 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors" 
          onClick={handleImportDataExcel}
        >
          Importar dados
        </button>
      </div>

      <ProductsTable products={topProducts} />

      <QuantityTable products={productQty} />
    </div>

    {modal && <Modal onClose={handleCloseModal} onDataImported={handleDataImported} />}
    </>
  );
}
