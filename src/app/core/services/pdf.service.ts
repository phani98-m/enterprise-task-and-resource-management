// import jsPDF from 'jspdf';

// import autoTable
// from 'jspdf-autotable';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  exportUsers(users: any[]) {

    // const doc = new jsPDF();

    // doc.text(
    //   'User Report',
    //   10,
    //   10
    // );

    // autoTable(doc, {

    //   head: [
    //     [
    //       'ID',
    //       'Name',
    //       'Email'
    //     ]
    //   ],

    //   body: users.map(user => [

    //     user.id,
    //     user.name,
    //     user.email

    //   ])

    // });

    // doc.save(
    //   'users-report.pdf'
    // );
  }
}