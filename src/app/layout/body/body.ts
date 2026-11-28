import { Component } from '@angular/core';
import { Catalogue } from '../../catalogue/catalogue';

@Component({
  selector: 'app-body',
  standalone: true,
  imports: [Catalogue],
  templateUrl: './body.html',
  styleUrl: './body.scss'
})
export class CatalogueBody {

}