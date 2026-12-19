import { Routes } from '@angular/router';
import { EmailFormComponent } from './email-form/email-form';
import { Catalogue } from './catalogue/catalogue';

export const routes: Routes = [
  { path: '', component: Catalogue, pathMatch: 'full' },
  { path: 'inscription', component: EmailFormComponent }
];
