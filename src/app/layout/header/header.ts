import { Component, inject } from '@angular/core';
import { CartService } from '../../cart';
import { PanierService } from '../../panier';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class AppHeader {

  private cartService = inject(CartService);
  private panierService = inject(PanierService);

  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  viderPanier(): void {
    this.panierService.viderPanier();
  }
}