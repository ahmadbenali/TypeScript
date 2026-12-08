import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Product } from '../model/product';

const API = 'https://dummyjson.com/products';

// DummyJSON has no camera, monitor or gaming category; headphones and watches are in mobile-accessories.
export const CATEGORIES = ['laptops', 'smartphones', 'tablets', 'mobile-accessories'];

@Service()
export class Productservice {
  private http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http
      .get<{ products: Product[] }>(`${API}?limit=0`)
      .pipe(map((r) => r.products.filter((p) => CATEGORIES.includes(p.category))));
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${API}/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http
      .get<{ products: Product[] }>(`${API}/category/${category}?limit=0`)
      .pipe(map((r) => r.products));
  }

  updateProduct(id: number, changes: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${API}/${id}`, changes);
  }

  deleteProduct(id: number): Observable<Product> {
    return this.http.delete<Product>(`${API}/${id}`);
  }

  getFinalPrice(p: Product): number {
    return Math.round(p.price * (100 - p.discountPercentage)) / 100;
  }
}
