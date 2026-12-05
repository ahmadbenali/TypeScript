import { Component, inject } from '@angular/core';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers {
  productService = inject(Productservice);
  offers = this.productService.getDiscountedProducts();
}
