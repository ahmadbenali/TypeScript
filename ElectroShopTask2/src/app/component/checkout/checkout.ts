import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../model/order';
import { Cartservice } from '../../service/cartservice';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  cart = inject(Cartservice);
  private router = inject(Router);

  customer: Customer = { name: '', email: '', phone: '', address: '' };
  sending = signal(false);
  failed = signal(false);

  placeOrder(): void {
    this.sending.set(true);
    this.failed.set(false);
    this.cart.placeOrder(this.customer).subscribe({
      next: () => this.router.navigate(['/order-confirmation']),
      error: () => {
        this.sending.set(false);
        this.failed.set(true);
      },
    });
  }
}
