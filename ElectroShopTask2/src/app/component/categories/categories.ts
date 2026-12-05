import { Component, inject, signal } from '@angular/core';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  private productService = inject(Productservice);

  categories = this.productService.getCategories();
  selected = signal(this.categories[0] ?? '');

  count(category: string) {
    return this.productService.getProducts().filter(p => p.category === category).length;
  }

  productsOf(category: string) {
    return this.productService.getProducts().filter(p => p.category === category);
  }
}
