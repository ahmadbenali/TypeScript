import { Component, inject } from '@angular/core';
import { Cartservice } from '../../service/cartservice';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  styleUrl: './order-confirmation.css',
  templateUrl: './order-confirmation.html',
})
export class OrderConfirmation {
  order = inject(Cartservice).lastOrder;
}
