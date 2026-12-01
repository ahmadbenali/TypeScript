import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../products';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  //In class field initializer

  private route = inject(ActivatedRoute);
  private productService = inject(Productservice);


  products = this.productService.getProducts();

  private id = Number(this.route.snapshot.paramMap.get('id'));

  product = this.products.find((p) => p.id === this.id);
}
