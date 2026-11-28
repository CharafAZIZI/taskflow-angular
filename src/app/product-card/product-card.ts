
import { Component, input, output } from '@angular/core';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {

  // Recevoir le produit depuis Catalogue
  product = input.required<Product>();

  // Envoyer le produit au composant parent
  add = output<Product>();

  // Déclencher l'ajout au panier
  addToCart(): void {
    this.add.emit(this.product());
  }
}
