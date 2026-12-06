import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { CartItem, Customer, Order } from '../model/order';
import { Product } from '../model/product';
import { Productservice } from './productservice';

@Service()
export class Cartservice {
  private http = inject(HttpClient);
  private productService = inject(Productservice);

  // shortcut: cart lives in memory and is lost on refresh, save to localStorage if it must survive
  readonly items = signal<CartItem[]>([]);
  readonly lastOrder = signal<Order | null>(null);
  readonly count = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
  readonly total = computed(
    () => Math.round(this.items().reduce((sum, i) => sum + this.subtotal(i) * 100, 0)) / 100,
  );

  subtotal(item: CartItem): number {
    return Math.round(this.productService.getFinalPrice(item.product) * item.quantity * 100) / 100;
  }

  add(product: Product): void {
    const existing = this.items().find((i) => i.product.id === product.id);
    if (existing) {
      this.setQuantity(product.id, existing.quantity + 1);
    } else if (product.stock > 0) {
      this.items.update((items) => [...items, { product, quantity: 1 }]);
    }
  }

  setQuantity(id: number, quantity: number): void {
    this.items.update((items) =>
      items.map((i) =>
        i.product.id === id
          ? { ...i, quantity: Math.min(Math.max(quantity, 1), i.product.stock) }
          : i,
      ),
    );
  }

  remove(id: number): void {
    this.items.update((items) => items.filter((i) => i.product.id !== id));
  }

  placeOrder(customer: Customer): Observable<Order> {
    const items = this.items();
    const total = this.total();
    const body = {
      userId: 1, // required by DummyJSON
      products: items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
      customer,
      total,
    };
    return this.http.post<{ id: number }>('https://dummyjson.com/carts/add', body).pipe(
      map(({ id }) => ({ id, customer, items, total })),
      tap((order) => {
        this.lastOrder.set(order);
        this.items.set([]);
      }),
    );
  }
}
