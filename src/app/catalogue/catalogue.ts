
import { Component, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductCard } from '../product-card/product-card';
import { CartService } from '../cart';
import { PanierService } from '../panier';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class Catalogue {

  private cartService = inject(CartService);

  // Propriétés calculées du panier
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  // Liste des produits disponibles dans le catalogue
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop HP',
      description: 'Ordinateur portable performant',
      price: 6500,
      image: 'https://placehold.co/400x250?text=Laptop+HP'
    },
    {
      id: 2,
      name: 'Smartphone Samsung',
      description: 'Smartphone dernière génération',
      price: 3500,
      image: 'https://placehold.co/400x250?text=Samsung'
    },
    {
      id: 3,
      name: 'Casque Bluetooth',
      description: 'Casque audio sans fil',
      price: 450,
      image: 'https://placehold.co/400x250?text=Headphones'
    },
    {
      id: 4,
      name: 'Souris Logitech',
      description: 'Souris sans fil ergonomique',
      price: 250,
      image: 'https://placehold.co/400x250?text=Mouse'
    }
  ];

  // Ajouter un produit au panier
  addToCart(product: Product): void {
    this.cartService.products.update(items => [...items, product]);
  }

  private panierService = inject(PanierService);

  viderPanier(): void {
    this.panierService.viderPanier();
  }
}
