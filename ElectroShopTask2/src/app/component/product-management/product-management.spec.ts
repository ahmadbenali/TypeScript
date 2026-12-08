import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { vi } from 'vitest';
import { ProductManagement } from './product-management';

const API = 'https://dummyjson.com/products';
const product = { id: 1, title: 'Old', category: 'laptops', price: 10, stock: 5, rating: 4 };

describe('ProductManagement', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('updates with GET then PUT, and deletes only after confirmation', async () => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [ProductManagement],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(ProductManagement);
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne(`${API}?limit=0`).flush({ products: [product] });
    await fixture.whenStable();

    component.edit(1);
    http.expectOne(`${API}/1`).flush({ ...product });
    component.editing()!.title = 'New';
    component.update();
    const put = http.expectOne(`${API}/1`);
    expect(put.request.method).toBe('PUT');
    expect(put.request.body.title).toBe('New');
    put.flush({ id: 1, title: 'New' });
    expect(component.products.value()![0]).toMatchObject({ title: 'New', rating: 4 });
    expect(component.editing()).toBeNull();

    vi.stubGlobal('confirm', () => false);
    component.delete(product as never);
    http.expectNone(`${API}/1`);

    vi.stubGlobal('confirm', () => true);
    component.delete(product as never);
    const del = http.expectOne(`${API}/1`);
    expect(del.request.method).toBe('DELETE');
    del.flush({ id: 1, isDeleted: true });
    expect(component.products.value()).toEqual([]);
    http.verify();
  });
});
