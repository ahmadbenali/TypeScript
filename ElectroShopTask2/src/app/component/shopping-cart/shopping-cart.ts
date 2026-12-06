import { Component, inject } from '@angular/core';
import { Cartservice } from '../../service/cartservice';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
  cart = inject(Cartservice);
  productService = inject(Productservice);
}
