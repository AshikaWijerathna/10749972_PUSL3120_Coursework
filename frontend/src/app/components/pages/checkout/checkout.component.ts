import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/services/cart.service';
import { ModelorderService } from 'src/app/services/modelorder.service';
import { UserService } from 'src/app/services/user.service';
import { Order } from 'src/app/shared/model/tagOrder';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  order:Order = new Order();
  checkoutForm!: FormGroup;
  constructor(cartService: CartService,
    private userService:UserService,
    private formBuilder: FormBuilder,
    private toastrService: ToastrService,
    private modelorderService:ModelorderService,
    private router:Router) {
    const cart = cartService.getCart();
    this.order.items = cart.cartitems;
    this.order.carttotalPrice = cart.carttotalPrice;
   }

  ngOnInit(): void {
    let {username, useraddress} = this.userService.currentUser;
    this.checkoutForm = this.formBuilder.group({
      username:[username, Validators.required],
      useraddress:[useraddress, Validators.required]
    });
  }

  get fc(){
    return this.checkoutForm.controls;
  }
  createOrder(){
    if(this.checkoutForm.invalid){
      this.toastrService.warning('Please fill the fields','Invalid Inputs');
      return;
    }
    if(!this.order.useraddressLatLng){
      this.toastrService.warning('The required current location is empty on the map', 'Location');
      return;
    }
    this.order.username = this.fc.username.value;
    this.order.useraddress = this.fc.useraddress.value;

    this.modelorderService.create(this.order).subscribe({
      next:()=>{
        this.router.navigateByUrl('/paymentPage');
      },
      error:(errorResponse) => {
        this.toastrService.error(errorResponse,'CartFood');
      }
    });
  }
}
