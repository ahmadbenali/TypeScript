import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  category: 'Electronics' | 'Accessories';
  isAvailable: boolean;
  discount: number;
  image: string;
}

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products: Product[] = [
    { id: 1, name: 'Laptop', price: 850, category: 'Electronics', isAvailable: true, discount: 15, image: 'https://picsum.photos/id/0/300/200' },
    { id: 2, name: 'Smartphone', price: 450, category: 'Electronics', isAvailable: true, discount: 0, image: 'https://picsum.photos/id/160/300/200' },
    { id: 3, name: 'Headphones', price: 120, category: 'Accessories', isAvailable: false, discount: 10, image: 'https://picsum.photos/id/10/300/200' },
    { id: 4, name: 'Smart Watch', price: 180, category: 'Accessories', isAvailable: true, discount: 20, image: 'https://picsum.photos/id/20/300/200' },
    { id: 5, name: 'Tablet', price: 300, category: 'Electronics', isAvailable: false, discount: 5, image: 'https://picsum.photos/id/48/300/200' },
    { id: 6, name: 'Keyboard', price: 65, category: 'Accessories', isAvailable: true, discount: 0, image: 'https://picsum.photos/id/30/300/200' },
    { id: 7, name: 'Gaming Mouse', price: 45, category: 'Accessories', isAvailable: true, discount: 10, image: 'https://picsum.photos/id/60/300/200' },
    { id: 8, name: 'Monitor', price: 220, category: 'Electronics', isAvailable: false, discount: 0, image: 'https://picsum.photos/id/180/300/200' },
  ];

  // Change these values to test the @switch and @if blocks
  orderStatus: string = 'Pending';
  selectedCategory: string = 'All Products';

  buyNow(productName: string): void {
    alert('You clicked Buy Now for: ' + productName);
  }
}
