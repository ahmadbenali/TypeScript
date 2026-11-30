import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  private id = Number(this.route.snapshot.paramMap.get('id'));

  product = PRODUCTS.find((p) => p.id === this.id);
}
