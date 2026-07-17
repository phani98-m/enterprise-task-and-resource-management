import * as XLSX from 'xlsx';

import { Injectable } from '@angular/core';
// import jsPDF from 'jspdf';

@Injectable({
    providedIn: 'root'
})
export class ExportService {



    exportUsers(users: any[]) {

        const worksheet =
            XLSX.utils.json_to_sheet(users);

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            'Users'
        );

        XLSX.writeFile(
            workbook,
            'users.xlsx'
        );
    }
    exportToCsv(data: any[]) {

        const ws =
            XLSX.utils.json_to_sheet(data);

        const wb =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            wb,
            ws,
            'Report'
        );

        XLSX.writeFile(
            wb,
            'report.xlsx'
        );
    }

    // exportToPDF() {
    //     const pdf =
    //         new jsPDF();

    //     pdf.text(
    //         'Project Report',
    //         10,
    //         10
    //     );

    //     pdf.save(
    //         'report.pdf'
    //     );
    // }

}