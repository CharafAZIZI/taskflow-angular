import { Injectable, signal, computed } from '@angular/core';
import { Product } from './models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  products = signal<Product[]>([]);

  totalItems = computed(() =>
    this.products().length
  );

  totalPrice = computed(() =>
    this.products().reduce(
      (total, product) => total + product.price,
      0
    )
  );
}
