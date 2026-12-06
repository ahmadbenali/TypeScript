import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Product } from '../model/product';
import { Cartservice } from './cartservice';

describe('Cartservice', () => {
  const product = { id: 1, price: 19.99, discountPercentage: 10, stock: 2 } as Product;
  const customer = { name: 'A', email: 'a@b.co', phone: '0790000000', address: 'Amman' };
  let cart: Cartservice;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    cart = TestBed.inject(Cartservice);
    http = TestBed.inject(HttpTestingController);
  });

  it('caps quantity at stock and totals discounted prices', () => {
    cart.add(product);
    cart.add(product);
    cart.add(product);
    expect(cart.count()).toBe(2);
    expect(cart.total()).toBe(35.98);
    cart.setQuantity(1, 0);
    expect(cart.count()).toBe(1);
  });

  it('clears the cart only after the POST succeeds', () => {
    cart.add(product);
    cart.placeOrder(customer).subscribe({ error: () => {} });
    http.expectOne('https://dummyjson.com/carts/add').flush('', { status: 500, statusText: 'x' });
    expect(cart.count()).toBe(1);

    cart.placeOrder(customer).subscribe();
    http.expectOne('https://dummyjson.com/carts/add').flush({ id: 51 });
    expect(cart.lastOrder()?.id).toBe(51);
    expect(cart.count()).toBe(0);
  });
});
