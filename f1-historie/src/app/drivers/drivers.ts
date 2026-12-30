import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { F1Api } from '../f1-api';

@Component({
  imports: [ DatePipe, RouterLink],
  selector: 'app-drivers',
  styleUrl: './drivers.css',
  templateUrl: './drivers.html',
})
export class Drivers {
  private api = inject(F1Api);
  private pageMeta = inject(Meta);

  drivers = signal<any[]>([]);
  search = signal('');

  filtered = computed(() => {
    const zoek = this.search().trim().toLowerCase();
    return this.drivers().filter(d =>
    (d.forename + '' + d.surname).toLowerCase().includes(zoek)
    );
  });

  constructor(){
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Ontdek Formule 1-coureurs en bekijk hun profielen en racegeschiedenis.',
    });
    this.api.getDrivers().subscribe(data => {
      console.log('Coureurs', data.length);
      this.drivers.set(data);
    });
  }
}
