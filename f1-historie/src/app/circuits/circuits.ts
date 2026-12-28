import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router'; 
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink],
  selector: 'app-circuits',
  styleUrl: './circuits.css',
  templateUrl: './circuits.html',
})
export class Circuits {
  private api= inject(F1Api);

  circuits = signal<any[]>([]);
  country = signal('');

  countries = computed(() =>
    [...new Set(this.circuits().map(c => c.country))].sort() 
  );
  filtered = computed(() => {
    const land = this.country();
    if (land === ''){
      return this.circuits();
    }
    return this.circuits().filter(c => c.country === land);
  });
  constructor() {
    this.api.getCircuits().subscribe(data => {
      console.log('circuits', data.length);
      this.circuits.set(data);
    });
  }
}
