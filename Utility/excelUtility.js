import ExcelJS from 'exceljs';

export async function readData(filePath, sheetNum, rowNum, cellNum) {
    //Creating an Excel File.
    const workbook = new ExcelJS.Workbook();
    //Reading an Excel File.
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet(sheetNum);
    if (!sheet) {
        throw new Error(`Worksheet ${sheetNum} not found`);
    }
    return sheet.getRow(rowNum).getCell(cellNum).value;
}