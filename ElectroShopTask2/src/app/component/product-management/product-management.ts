import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { Product } from '../../model/product';
import { Productservice } from '../../service/productservice';

@Component({
  selector: 'app-product-management',
  standalone: false,
  styleUrl: './product-management.css',
  templateUrl: './product-management.html',
})
export class ProductManagement {
  private productService = inject(Productservice);

  products = rxResource({ stream: () => this.productService.getProducts() });
  editing = signal<Product | null>(null);
  updated = signal<Product | null>(null);
  busy = signal(false);
  message = signal('');
  error = signal('');

  edit(id: number): void {
    this.send(this.productService.getProductById(id), 'Could not load the product.', (product) =>
      this.editing.set(product),
    );
  }

  // DummyJSON only simulates PUT and DELETE, so patch the list here: a reload would bring back the old data.
  update(): void {
    const { id, title, description, price, brand, category, stock, discountPercentage, thumbnail } =
      this.editing()!;
    const changes = { title, description, price, brand, category, stock, discountPercentage, thumbnail };

    this.send(this.productService.updateProduct(id, changes), 'Update failed.', (response) => {
      const product = { ...this.editing()!, ...response };
      this.products.update((list) => list?.map((p) => (p.id === id ? product : p)));
      this.editing.set(null);
      this.updated.set(product);
      this.message.set('Product updated successfully.');
    });
  }

  delete(product: Product): void {
    if (!confirm(`Delete "${product.title}"?`)) return;

    this.send(this.productService.deleteProduct(product.id), 'Delete failed.', () => {
      this.products.update((list) => list?.filter((p) => p.id !== product.id));
      this.message.set(`"${product.title}" deleted successfully.`);
    });
  }

  private send(request: Observable<Product>, failure: string, success: (p: Product) => void): void {
    this.busy.set(true);
    this.message.set('');
    this.error.set('');
    this.updated.set(null);
    request.subscribe({
      next: (response) => {
        this.busy.set(false);
        success(response);
      },
      error: () => {
        this.busy.set(false);
        this.error.set(`${failure} Please try again.`);
      },
    });
  }
}
