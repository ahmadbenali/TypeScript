import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductList } from './component/product-list/product-list';
import { ProductDetails } from './component/product-details/product-details';
import { Categories } from './component/categories/categories';
import { Home } from './component/home/home';
import { NotFound } from './component/not-found/not-found';

const routes: Routes = [

   { path: '',                     component: Home }, 
   { path: 'products',             component: ProductList}  , // pro
   { path: 'products/:id',         component: ProductDetails },
   { path: 'categories',           component: Categories}, //
   { path: '**',                   component: NotFound },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
