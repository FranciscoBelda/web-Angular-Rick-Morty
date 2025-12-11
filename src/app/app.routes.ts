import { Routes } from '@angular/router';
import {ListPage} from './components/web/list-page/list-page';
import {DetailPage} from './components/web/detail-page/detail-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'characters/list',
    pathMatch: 'full'
  },
  {
    path: 'characters/list',
    component: ListPage
  },
  {
    path: 'characters/detail/:id',
    component: DetailPage
  },
  {
    path: '**',
    redirectTo: 'characters/list',
    pathMatch: 'full'
  }
];
