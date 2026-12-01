import { Component } from '@angular/core';
import { Router } from '@angular/router';
//import { PRODUCTS } from '../../products';
import { Product } from '../../model/product';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {

  constructor (private router: Router, private productService: Productservice){}

  products: Product[] = [];
  ngOnInit() {
    this.products = this.productService.getProducts();
    this.productService.getProductsObservable().subscribe(products => {
      this.products = products;
    });
  }

  // Change these values to test the @switch and @if blocks
  orderStatus: string = 'Pending';
  selectedCategory: string = 'All Products';

  buyNow(productName: string): void {
    alert('You clicked Buy Now for: ' + productName);
  }

  open(id: number) {
    this.router.navigate(['/products', id]);
  }
  
  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.products = this.productService.getProducts(); 
  }
}
