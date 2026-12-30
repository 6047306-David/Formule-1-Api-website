import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { F1Api } from '../f1-api';

@Component({
  imports: [DatePipe, DecimalPipe, RouterLink],
  selector: 'app-driver-detail',
  styleUrl: './driver-detail.css',
  templateUrl: './driver-detail.html',
})
export class DriverDetail {
  private api = inject(F1Api);
  private route = inject(ActivatedRoute);
  private pageMeta = inject(Meta);
  private pageTitle = inject(Title);

  driver = signal<any>(null);
  results = signal<any[]>([]);

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Bekijk de carrière en Formule 1-resultaten van deze coureur.',
    });
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getDriver(id).subscribe(data => {
      console.log('coureur', data);
      this.driver.set(data[0]);
      if (data[0]) {
        const driverName = `${data[0].forename} ${data[0].surname}`.trim();
        this.pageTitle.setTitle(`${driverName} | F1 Historie`);
        this.pageMeta.updateTag({
          name: 'description',
          content: `Bekijk de Formule 1-carrière, racegeschiedenis en resultaten van ${driverName}.`,
        });
      }
    });
    
    this.api.getDriverResults(id).subscribe(data => {
      console.log('resultaten', data.length);
      this.results.set(data);
    });
  }
}
