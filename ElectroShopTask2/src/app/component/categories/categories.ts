import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CATEGORIES, Productservice } from '../../service/productservice';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  private productService = inject(Productservice);

  categories = CATEGORIES;
  selected = signal(CATEGORIES[0]);

  products = rxResource({
    params: () => this.selected(),
    stream: ({ params }) => this.productService.getProductsByCategory(params),
  });
}
