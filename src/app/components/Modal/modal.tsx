"use client";

import { useState } from 'react';
import DragDropUpload from '../DragDrop/drag-drop-upload';
import ExcelService, { ExcelData } from '../../services/excel-service';

interface ModalProps {
  onClose: () => void;
  onDataImported?: (data: ExcelData[]) => void;
}

export default function Modal({ onClose, onDataImported }: ModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError("");
  };

  const handleImport = async () => {
    if (!selectedFile) {
      setError('Por favor, selecione um arquivo primeiro');
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await ExcelService.processExcelFile(selectedFile);
      
      if (result.success && result.data) {
        console.log('Dados importados:', result.data);
        
        if (onDataImported) {
          onDataImported(result.data);
        }
        
        setSuccess(true);
        
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setSelectedFile(null);
        }, 2000);
      } else {
        setError(result.error || 'Erro ao processar o arquivo');
        setLoading(false);
      }
    } catch (err) {
      setError('Erro inesperado ao processar o arquivo');
      setLoading(false);
      console.error('Erro:', err);
    }
  };

  const handleCancel = () => {
    if (!loading) {
      setSelectedFile(null);
      setSuccess(false);
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleCancel}
    >
      <div 
        className="bg-white rounded-lg p-6 shadow-xl max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Importar Dados de Vendas</h2>
          <button 
            onClick={handleCancel}
            disabled={loading}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="rounded-full bg-green-100 p-4 mb-4">
              <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Importação Concluída!</h3>
            <p className="text-gray-600">Seus dados foram importados com sucesso.</p>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              Arraste e solte seu arquivo Excel ou CSV para importar os dados de vendas no sistema.
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">{error}</span>
              </div>
            )}

            <DragDropUpload onFileSelect={handleFileSelect} loading={loading} />

            <div className="flex justify-end gap-4 mt-6">
              <button 
                onClick={handleCancel}
                disabled={loading}
                className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
              <button 
                onClick={handleImport}
                disabled={loading || !selectedFile}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Importando...
                  </>
                ) : (
                  'Importar'
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}