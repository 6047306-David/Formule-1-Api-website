import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink],
  selector: 'app-teams',
  styleUrl: './teams.css',
  templateUrl: './teams.html',
})
export class Teams {
  private api = inject(F1Api);

  teams = signal<any[]>([]);
  search= signal('');

  filtered = computed(() => {
    const zoek = this.search().trim().toLowerCase();
    return this.teams().filter(t => t.name.toLowerCase().includes(zoek));
  });

  constructor() {
    this.api.getConstructors().subscribe(data => {
      console.log('teams', data.length);
      this.teams.set(data); 
    });
  }
}
