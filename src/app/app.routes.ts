import { Routes } from '@angular/router';
import { ArticleDetailComponent } from './components/article-detail/article-detail.component';
import { ArticleEditComponent } from './components/article-edit/article-edit.component';

export const routes: Routes = [
  { path: 'articles/new', component: ArticleEditComponent },
  { path: 'articles/:id/edit', component: ArticleEditComponent },
  { path: 'articles/:id', component: ArticleDetailComponent },
  { path: '', redirectTo: '/articles/new', pathMatch: 'full' }
];
