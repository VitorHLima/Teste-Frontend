import * as XLSX from 'xlsx';

export interface ExcelData {
  [key: string]: any;
}

class ExcelService {
  static readExcel(file: File): Promise<ExcelData[]> {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      
      fileReader.onload = (e) => {
        try {
          const bufferArray = e.target?.result;
          const wb = XLSX.read(bufferArray, { type: "buffer" });
          const wsname = wb.SheetNames[0];
          const ws = wb.Sheets[wsname];
          const data = XLSX.utils.sheet_to_json(ws);
          resolve(data as ExcelData[]);
        } catch (error) {
          reject(error);
        }
      };

      fileReader.onerror = (error) => {
        reject(error);
      };

      fileReader.readAsArrayBuffer(file);
    });
  }

  static async processExcelFile(file: File): Promise<{
    success: boolean;
    data?: ExcelData[];
    error?: string;
  }> {
    try {
      const data = await this.readExcel(file);
      
      if (!data || data.length === 0) {
        return {
          success: false,
          error: 'O arquivo está vazio ou não contém dados válidos'
        };
      }

      return {
        success: true,
        data
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao processar o arquivo. Verifique se o formato está correto.'
      };
    }
  }
}

export default ExcelService;
