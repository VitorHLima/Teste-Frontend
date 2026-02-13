interface IExcelFile {
    name: string;
    type: string;
    size: number;
    lastModified: number;
}

interface IExcelData {
    Date: Date;
    Category: string;
    Code_Product: string;
    Name_Product: string;
    Quantity: number;
    Income: number;
    Month: string;
}