import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Product } from '../../model/product';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private productService = inject(Productservice);

  products = rxResource({ stream: () => this.productService.getProducts() });

  availableCount(products: Product[]): number {
    return products.filter((p) => p.stock > 0).length;
  }

  discountedCount(products: Product[]): number {
    return products.filter((p) => p.discountPercentage > 0).length;
  }
}
