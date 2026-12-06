import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers {
  productService = inject(Productservice);

  offers = rxResource({
    stream: () =>
      this.productService
        .getProducts()
        .pipe(map((products) => products.filter((p) => p.discountPercentage > 0))),
  });
}
