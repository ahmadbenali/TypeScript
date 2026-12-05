import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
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
import { AddProduct } from './component/add-product/add-product';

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
    AddProduct,
    SpecialOffers,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
