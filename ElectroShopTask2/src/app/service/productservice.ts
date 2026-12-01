import { Service } from '@angular/core';
import { Product } from '../model/product';
import { Observable, of } from 'rxjs';

@Service()
export class Productservice {
    products: Product[] = [
            {
                id: 1,
                name: 'Smartphone',
                description: 'A high-end smartphone with a large display and powerful processor.',
                price: 999.99,
                imageUrl: 'https://example.com/smartphone.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 10
            },
            {
                id: 2,
                name: 'Laptop',
                description: 'A lightweight laptop with a long battery life and fast performance.',
                price: 1499.99,
                imageUrl: 'https://example.com/laptop.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 15
            },
            {
                id: 3,
                name: 'Headphones',
                description: 'Noise-cancelling headphones with excellent sound quality.',
                price: 199.99,
                imageUrl: 'https://example.com/headphones.jpg',
                category: 'Electronics',
                isAvailable: false,
                discountPercentage: 5
            },
            {
                id: 4,
                name: 'Smartwatch',
                description: 'A stylish smartwatch with fitness tracking and notifications.',
                price: 299.99,
                imageUrl: 'https://example.com/smartwatch.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 20
            },
            {
                id: 5,
                name: 'Tablet',
                description: 'A versatile tablet with a high-resolution display and long battery life.',
                price: 499.99,
                imageUrl: 'https://example.com/tablet.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 12  
            } ,
            {
                id: 6,
                name: 'Camera',
                description: 'A professional-grade camera with advanced features and high image quality.',
                price: 1999.99,
                imageUrl: 'https://example.com/camera.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 8
            },
            {
                id: 7,
                name: 'Gaming Console',
                description: 'A powerful gaming console with a wide selection of games and online features.',
                price: 399.99,
                imageUrl: 'https://example.com/gaming-console.jpg',
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 18
            },
            {
                id: 8,
                name: 'Bluetooth Speaker',
                description: 'A portable Bluetooth speaker with excellent sound quality and long battery life.',
                price: 149.99,
                imageUrl: 'https://example.com/bluetooth-speaker.jpg',  
                category: 'Electronics',
                isAvailable: true,
                discountPercentage: 10
            }

    ]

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
    
}
