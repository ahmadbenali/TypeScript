import { Component } from '@angular/core';
import { Productservice } from '../../service/productservice';
import {Product} from '../../model/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  
  constructor(private router: Router,private productService: Productservice) {
    this.productservice = productService;
  }
 
  productservice: Productservice;
  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    category: '',
    isAvailable: false,
    discountPercentage: 0

  };

  addProduct() {
    const id = Math.max(0, ...this.productservice.getProducts().map(p => p.id)) + 1;
    this.productservice.addProduct({ ...this.newProduct, id });
    this.router.navigate(['/products']);
  }
  
}
