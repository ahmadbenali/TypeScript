import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Cartservice } from '../../service/cartservice';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private productService = inject(Productservice);
  cart = inject(Cartservice);

  products = rxResource({ stream: () => this.productService.getProducts() });
}
