import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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

  driver = signal<any>(null);
  results = signal<any[]>([]);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getDriver(id).subscribe(data => {
      console.log('coureur', data);
      this.driver.set(data[0]);
    });
    
    this.api.getDriverResults(id).subscribe(data => {
      console.log('resultaten', data.length);
      this.results.set(data);
    });
  }
}
