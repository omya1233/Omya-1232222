import * as XLSX from 'xlsx';

export class ExcelUtils {
  static getExcelData(filepath, sheetname) {
    try {
      const wb = XLSX.readFile(filepath);
      const sheet = wb.Sheets[sheetname]; // ✅ Square brackets [] instead of ()
      if (!sheet) {
        throw new Error(`Sheet '${sheetname}' not found`);
      }
      const data = XLSX.utils.sheet_to_json(sheet);
      //Above used to convert the excel to the json format 
      return data;
    } catch (error) {
      console.error('Excel read error:', error);
      throw error; // Re-throw so you see the real error instead of getting undefined
    }
  }
}