import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './component/header/header';
import { Navbar } from './component/navbar/navbar';
import { ProductList } from './component/product-list/product-list';
import { ProductDetails } from './component/product-details/product-details';
import { Footer } from './component/footer/footer';
import { ShoppingCart } from './component/shopping-cart/shopping-cart';
import { Categories } from './component/categories/categories';
import { Home } from './component/home/home';
import { NotFound } from './component/not-found/not-found';
import { SpecialOffers } from './component/special-offers/special-offers';
import { Checkout } from './component/checkout/checkout';
import { OrderConfirmation } from './component/order-confirmation/order-confirmation';
import { ProductManagement } from './component/product-management/product-management';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    ProductList,
    ProductDetails,
    Footer,
    ShoppingCart,
    Categories,
    Home,
    NotFound,
    SpecialOffers,
    Checkout,
    OrderConfirmation,
    ProductManagement,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
