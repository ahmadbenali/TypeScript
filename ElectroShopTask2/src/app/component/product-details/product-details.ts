import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  productService = inject(Productservice);

  private id = Number(this.route.snapshot.paramMap.get('id'));

  product = this.productService.getProductById(this.id);
}
