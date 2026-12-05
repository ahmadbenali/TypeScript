import { Component } from '@angular/core';
import { Productservice } from '../../service/productservice';
import { Product } from '../../model/product';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  productlist: Product[] = [];
  constructor(private productService: Productservice) {
    this.productlist = productService.getProducts();
  }

  getAvailableProductsCount(): number {
    return this.productService.getAvailableProductsCount();
  }
  getProductsCount(): number {
    return this.productService.getProductsCount();
  }
  getDiscountedProductsCount(): number {
    return this.productService.getDiscountedProductsCount();
  }
}
