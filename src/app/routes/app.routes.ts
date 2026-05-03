import { Routes } from '@angular/router';
import { SeiteDetailComponent } from '../components/seite-detail/seite-detail.component';
import { SeiteEditComponent } from '../components/seite-edit/seite-edit.component';

export const routes: Routes = [
  { path: 'seiten/new', component: SeiteEditComponent },
  { path: 'seiten/:id', component: SeiteDetailComponent },
  { path: '', redirectTo: '/seiten/0', pathMatch: 'full' }
];
