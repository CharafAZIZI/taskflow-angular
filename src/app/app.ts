import { Component } from '@angular/core';
import { AppHeader } from './layout/header/header';
import { CatalogueBody } from './layout/body/body';
import { AppFooter } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AppHeader,
    CatalogueBody,
    AppFooter
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}