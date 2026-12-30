import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { F1Api } from '../f1-api';

@Component({
  imports: [RouterLink],
  selector: 'app-teams',
  styleUrl: './teams.css',
  templateUrl: './teams.html',
})
export class Teams {
  private api = inject(F1Api);
  private pageMeta = inject(Meta);

  teams = signal<any[]>([]);
  search= signal('');

  filtered = computed(() => {
    const zoek = this.search().trim().toLowerCase();
    return this.teams().filter(t => t.name.toLowerCase().includes(zoek));
  });

  constructor() {
    this.pageMeta.updateTag({
      name: 'description',
      content: 'Ontdek Formule 1-teams en bekijk hun profielen en resultaten.',
    });
    this.api.getConstructors().subscribe(data => {
      console.log('teams', data.length);
      this.teams.set(data); 
    });
  }
}
