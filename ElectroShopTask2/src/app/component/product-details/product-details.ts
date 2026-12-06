import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Cartservice } from '../../service/cartservice';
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
  cart = inject(Cartservice);

  private id = Number(this.route.snapshot.paramMap.get('id'));

  product = rxResource({ stream: () => this.productService.getProductById(this.id) });
}
