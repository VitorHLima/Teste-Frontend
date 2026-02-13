import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MonthlyData {
  month: string;
  value: number;
}

interface BarChartComponentProps {
  data: MonthlyData[];
}

const margin = {
  top: 20,
  right: 30,
  left: 20,
  bottom: 25,
};

const formatAxisTick = (value: any): string => {
  return `*${value}*`;
};

export default function BarChartComponent({ data }: BarChartComponentProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow">
      <h3 className="text-gray-800 font-semibold mb-4">Vendas por Mês</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip 
              formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')},00`}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
            />
            <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-end mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-blue-600"></div>
          <span className="text-sm text-gray-600">Vendas</span>
        </div>
      </div>
    </div>
  );
}