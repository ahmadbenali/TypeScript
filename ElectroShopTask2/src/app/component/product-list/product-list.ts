import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PRODUCTS } from '../../products';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {

  constructor (private router: Router){}

  products = PRODUCTS;

  // Change these values to test the @switch and @if blocks
  orderStatus: string = 'Pending';
  selectedCategory: string = 'All Products';

  buyNow(productName: string): void {
    alert('You clicked Buy Now for: ' + productName);
  }

  open(id: number) {
    this.router.navigate(['/products', id]);
  }
}
