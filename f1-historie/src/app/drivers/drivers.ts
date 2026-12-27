import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { F1Api } from '../f1-api';

@Component({
  imports: [ DatePipe, RouterLink],
  selector: 'app-drivers',
  styleUrl: './drivers.css',
  templateUrl: './drivers.html',
})
export class Drivers {
  private api = inject(F1Api);

  drivers = signal<any[]>([]);
  search = signal('');

  filtered = computed(() => {
    const zoek = this.search().trim().toLowerCase();
    return this.drivers().filter(d =>
    (d.forename + '' + d.surname).toLowerCase().includes(zoek)
    );
  });

  constructor(){
    this.api.getDrivers().subscribe(data => {
      console.log('Coureurs', data.length);
      this.drivers.set(data);
    });
  }
}
