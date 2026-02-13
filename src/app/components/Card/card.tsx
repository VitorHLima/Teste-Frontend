export default function Card({ title, value }: { title: string; value: string }) {
    return (
            <div className="bg-white rounded-lg p-6 shadow w-full">
                <p className="text-gray-600 text-sm mb-2">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
    );
}
    