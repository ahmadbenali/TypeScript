import { Service } from '@angular/core';
import { Product } from '../model/product';
import { Observable, of } from 'rxjs';

@Service()
export class Productservice {
    products: Product[] = [
        { id: 1, name: 'Gaming Laptop Pro', description: 'Powerful gaming laptop with RTX graphics and 165Hz display.', price: 1000, imageUrl: 'https://placehold.co/300x200?text=Gaming+Laptop+Pro', category: 'Laptops', isAvailable: true, discountPercentage: 20 },
        { id: 2, name: 'UltraBook Air', description: 'Lightweight laptop with a long battery life and fast performance.', price: 1499.99, imageUrl: 'https://placehold.co/300x200?text=UltraBook+Air', category: 'Laptops', isAvailable: true, discountPercentage: 15 },
        { id: 3, name: 'Business Laptop', description: 'Reliable laptop for office work and travel.', price: 799.5, imageUrl: 'https://placehold.co/300x200?text=Business+Laptop', category: 'Laptops', isAvailable: false, discountPercentage: 0 },
        { id: 4, name: 'Smartphone X', description: 'High-end smartphone with a large display and powerful processor.', price: 999.99, imageUrl: 'https://placehold.co/300x200?text=Smartphone+X', category: 'Smartphones', isAvailable: true, discountPercentage: 10 },
        { id: 5, name: 'Smartphone Lite', description: 'Affordable smartphone with a great camera.', price: 349.99, imageUrl: 'https://placehold.co/300x200?text=Smartphone+Lite', category: 'Smartphones', isAvailable: true, discountPercentage: 5 },
        { id: 6, name: 'Foldable Phone', description: 'Next generation foldable smartphone.', price: 1799, imageUrl: 'https://placehold.co/300x200?text=Foldable+Phone', category: 'Smartphones', isAvailable: false, discountPercentage: 0 },
        { id: 7, name: 'Wireless Headphones', description: 'Noise-cancelling headphones with excellent sound quality.', price: 199.99, imageUrl: 'https://placehold.co/300x200?text=Wireless+Headphones', category: 'Accessories', isAvailable: true, discountPercentage: 25 },
        { id: 8, name: 'Smartwatch', description: 'Stylish smartwatch with fitness tracking and notifications.', price: 299.99, imageUrl: 'https://placehold.co/300x200?text=Smartwatch', category: 'Accessories', isAvailable: true, discountPercentage: 20 },
        { id: 9, name: 'Phone Case', description: 'Durable protective case for your phone.', price: 19.99, imageUrl: 'https://placehold.co/300x200?text=Phone+Case', category: 'Accessories', isAvailable: true, discountPercentage: 0 },
        { id: 10, name: 'Gaming Console', description: 'Powerful console with a wide selection of games.', price: 399.99, imageUrl: 'https://placehold.co/300x200?text=Gaming+Console', category: 'Gaming', isAvailable: true, discountPercentage: 18 },
        { id: 11, name: 'Gaming Mouse', description: 'High precision RGB gaming mouse.', price: 59.99, imageUrl: 'https://placehold.co/300x200?text=Gaming+Mouse', category: 'Gaming', isAvailable: true, discountPercentage: 12 },
        { id: 12, name: 'Mechanical Keyboard', description: 'Mechanical gaming keyboard with custom switches.', price: 129.99, imageUrl: 'https://placehold.co/300x200?text=Mechanical+Keyboard', category: 'Gaming', isAvailable: false, discountPercentage: 0 },
        { id: 13, name: 'Robot Vacuum', description: 'Smart robot vacuum with app control.', price: 449.99, imageUrl: 'https://placehold.co/300x200?text=Robot+Vacuum', category: 'Home Appliances', isAvailable: true, discountPercentage: 30 },
        { id: 14, name: 'Air Fryer', description: 'Large capacity air fryer for healthy cooking.', price: 89.99, imageUrl: 'https://placehold.co/300x200?text=Air+Fryer', category: 'Home Appliances', isAvailable: true, discountPercentage: 10 }
    ];

    getProductsObservable(): Observable<Product[]> {
        return of(this.products);
    }

    getProductsCount(): number {
        return this.products.length;
    }

    getAvailableProductsCount(): number {
        return this.products.filter(product => product.isAvailable).length;
    }

    getProducts(): Product[] {
        return this.products;
    }

    getProductById(id: number): Product | undefined {
        return this.products.find((product) => product.id === id);
    }

    addProduct(product: Product): void {
        this.products.push(product);
    }

    updateProduct(id: number, updatedProduct: Product): void {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products[index] = updatedProduct;
        }
    }
    deleteProduct(id: number): void {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
        }
    }

    getDiscountedProducts(): Product[] {
        return this.products.filter(p => p.discountPercentage > 0);
    }

    getDiscountedProductsCount(): number {
        return this.getDiscountedProducts().length;
    }

    getCategories(): string[] {
        return [...new Set(this.products.map(p => p.category))];
    }

    getFinalPrice(p: Product): number {
        return p.price * (1 - p.discountPercentage / 100);
    }
}
