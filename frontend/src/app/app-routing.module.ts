import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/guards/auth.guard';
import { CartPageComponent } from './components/pages/cart-page/cart-page.component';
import { CheckoutComponent } from './components/pages/checkout/checkout.component';
import { FoodpageComponent } from './components/pages/foodpage/foodpage.component';
import { HomeComponent } from './components/pages/home/home.component';
import { LoginpageComponent } from './components/pages/loginpage/loginpage.component';
import { RegisterpageComponent } from './components/pages/registerpage/registerpage.component';
import { PayComponent } from './components/pages/pay/pay.component';
import { OrdercreComponent } from './components/pages/ordercre/ordercre.component';


const routes: Routes = [
  {path:'', component:HomeComponent},
  {path:'search/:searchWord', component:HomeComponent},
  {path: 'tag/:tag',component:HomeComponent},
  {path: 'food/:foodid',component:FoodpageComponent},
  {path: 'cart-page', component: CartPageComponent},
  {path: 'loginpage', component: LoginpageComponent},
  {path: 'registerpage',component: RegisterpageComponent},
  {path: 'ordercheckout', component:CheckoutComponent, canActivate:[AuthGuard]},
  {path: 'paymentPage', component:PayComponent, canActivate:[AuthGuard]},
  {path: 'track/:orderId',component:OrdercreComponent, canActivate:[AuthGuard]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
