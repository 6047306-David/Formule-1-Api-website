import { Routes } from '@angular/router';
import { Seasons } from './seasons/seasons';
import { RaceDetail } from './race-detail/race-detail';
import { Standings } from './standings/standings';
import { Drivers } from './drivers/drivers';
import { DriverDetail } from './driver-detail/driver-detail';
import { Circuits } from './circuits/circuits';
import { CircuitDetail } from './circuit-detail/circuit-detail';
import { Teams } from  './teams/teams';
import { TeamDetail } from './team-detail/team-detail';
export const routes: Routes = [
    { path: '', redirectTo: 'seizoenen', pathMatch: 'full'},
    { path: 'seizoenen', component: Seasons},
    { path: 'race/:id', component: RaceDetail},
    { path: 'standen', component: Standings},
    { path: 'coureurs', component: Drivers},
    { path: 'coureurs/:id', component: DriverDetail},
    { path: 'circuits', component: Circuits},
    { path: 'circuits/:id', component: CircuitDetail},
    { path: 'teams', component: Teams},
    { path: 'teams/:id', component: TeamDetail},
];
