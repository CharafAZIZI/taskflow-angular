import { Injectable, inject } from '@angular/core';
import { CartService } from './cart';

@Injectable({
  providedIn: 'root'
})
export class PanierService {

  private cartService = inject(CartService);

  // Vider le panier
  viderPanier(): void {
    this.cartService.products.set([]);
  }
}
