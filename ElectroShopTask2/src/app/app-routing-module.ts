import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductList } from './component/product-list/product-list';
import { ProductDetails } from './component/product-details/product-details';
import { Categories } from './component/categories/categories';
import { Home } from './component/home/home';
import { NotFound } from './component/not-found/not-found';
import { SpecialOffers } from './component/special-offers/special-offers';
import { ShoppingCart } from './component/shopping-cart/shopping-cart';
import { Checkout } from './component/checkout/checkout';
import { OrderConfirmation } from './component/order-confirmation/order-confirmation';
import { ProductManagement } from './component/product-management/product-management';

const routes: Routes = [

   { path: '',                     component: Home }, 
   { path: 'products',             component: ProductList}  , // pro
   { path: 'products/:id',         component: ProductDetails },
   { path: 'categories',           component: Categories}, //
   { path: 'special-offers',       component: SpecialOffers },
   { path: 'cart',                 component: ShoppingCart },
   { path: 'checkout',             component: Checkout },
   { path: 'order-confirmation',   component: OrderConfirmation },
   { path: 'product-management',   component: ProductManagement },
   { path: '**',                   component: NotFound },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
