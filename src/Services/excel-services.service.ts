import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
@Injectable({
  providedIn: 'root'
})
export class ExcelServicesService {
  constructor() { }
  public exportAsExcelFile(json: any[], excelFileName: string): void {
       const headers = {
      cost: 'المبلغ',
      notes: 'ملاحظات',
      monthName: 'الشهر',
      studentName: 'اسم الطالب',
      className: 'الصف'
    };

    // 🔹 إعادة بناء البيانات بالترتيب الصحيح
    const worksheetData = json.map(item => ({
      [headers.cost]: item.cost,
      [headers.notes]: item.notes,
      [headers.monthName]: item.monthName,
      [headers.studentName]: item.studentName,
      [headers.className]: item.className
    }));
     const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(worksheetData);

    // إنشاء Workbook
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'الاشتراكات');

    // كتابة الملف
    const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const file = new Blob([excelBuffer], { type: 'application/octet-stream' });

    // حفظ الملف
    // saveAs(file, `${fileName}.xlsx`);
    this.saveAsExcelFile(excelBuffer, excelFileName);
  }
  private saveAsExcelFile(buffer: any, fileName: string): void {
     const data: Blob = new Blob([buffer], {type: EXCEL_TYPE});
     FileSaver.saveAs(data, fileName + '_export_' + new  Date().getTime() + EXCEL_EXTENSION);
  }
}
