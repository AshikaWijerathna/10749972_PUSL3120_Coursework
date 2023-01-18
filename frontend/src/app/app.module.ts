import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {HttpClientModule, HTTP_INTERCEPTORS} from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/partials/header/header.component';
import { HomeComponent } from './components/pages/home/home.component';
import { SearchComponent } from './components/partials/search/search.component';
import { TagsComponent } from './components/partials/tags/tags.component';
import { FoodpageComponent } from './components/pages/foodpage/foodpage.component';
import { TitlenameComponent } from './components/partials/titlename/titlename.component';
import { CartPageComponent } from './components/pages/cart-page/cart-page.component';
import { NotfoundpageComponent } from './components/partials/notfoundpage/notfoundpage.component';
import { LoginpageComponent } from './components/pages/loginpage/loginpage.component';
import { ReactiveFormsModule } from '@angular/forms';
import {ToastrModule} from 'ngx-toastr';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { LoginhelpComponent } from './components/partials/loginhelp/loginhelp.component';
import { HelpvalidationComponent } from './components/partials/helpvalidation/helpvalidation.component';
import { HelpinputComponent } from './components/partials/helpinput/helpinput.component';
import { HelpbtnComponent } from './components/partials/helpbtn/helpbtn.component';
import { RegisterpageComponent } from './components/pages/registerpage/registerpage.component';
import { LoadingserviceComponent } from './components/partials/loadingservice/loadingservice.component';
import { LoadingserviceInterceptor } from './shared/interceptors/loadingservice.interceptor';
import { CheckoutComponent } from './components/pages/checkout/checkout.component';
import { OrderComponent } from './components/partials/order/order.component';
import { MapComponent } from './components/partials/map/map.component';
import { AuthInterceptor } from './auth/auth.interceptor';
import { PayComponent } from './components/pages/pay/pay.component';
import { PbuttonComponent } from './components/partials/pbutton/pbutton.component';
import { OrdercreComponent } from './components/pages/ordercre/ordercre.component';
import { PagefooterComponent } from './components/partials/pagefooter/pagefooter.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    SearchComponent,
    TagsComponent,
    FoodpageComponent,
    TitlenameComponent,
    CartPageComponent,
    NotfoundpageComponent,
    LoginpageComponent,
    LoginhelpComponent,
    HelpvalidationComponent,
    HelpinputComponent,
    HelpbtnComponent,
    RegisterpageComponent,
    LoadingserviceComponent,
    CheckoutComponent,
    OrderComponent,
    MapComponent,
    PayComponent,
    PbuttonComponent,
    OrdercreComponent,
    PagefooterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut: 7000,
      positionClass: 'toast-bottom-right',
      newestOnTop:false
    }),


  ],
  providers: [
    {provide:HTTP_INTERCEPTORS, useClass:AuthInterceptor, multi:true},
    {provide:HTTP_INTERCEPTORS, useClass:LoadingserviceInterceptor, multi:true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
