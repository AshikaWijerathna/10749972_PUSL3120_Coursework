import { serializeNodes } from '@angular/compiler/src/i18n/digest';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/services/cart.service';
import { ModelorderService } from 'src/app/services/modelorder.service';
import { Order } from 'src/app/shared/model/tagOrder';

//window.paypal
declare var paypal:any;
@Component({
  selector: 'app-pbutton',
  templateUrl: './pbutton.component.html',
  styleUrls: ['./pbutton.component.css']
})
export class PbuttonComponent implements OnInit {
  @Input()
  order!:Order;

  @ViewChild('paypal',{static:true})
  paypalElement!: ElementRef;

  constructor(private cartService: CartService, private modelorderService:ModelorderService, private toastrService: ToastrService, private router:Router) { }

  ngOnInit(): void {
    const self = this;
    paypal
    .Buttons({
      createOrder: (data: any, actions: any) =>{
        return actions.order.create({
          purchase_units: [
            {
              amount: {
                courrency_code: 'USD',
                value: self.order.carttotalPrice,
              },
            },
          ],
        });
      },
      onApprove: async (data: any, actions: any) => {
        const payment = await actions.order.capture();
        this.order.paymentNo = payment.id;
        self.modelorderService.pay(this.order).subscribe(
          {
            next: (orderId) => {
              this.cartService.clearCartFood();
              this.router.navigateByUrl('/track/' + orderId);
              this.toastrService.success(
                'Payment Saved Successfully',
                'Success'
              );
            },
            error: (error) => {
              this.toastrService.error('Payment Save Failed', 'Error');
            }
          }
        );
      },

      onError: (err: any) => {
        this.toastrService.error('Payment Failed', 'Error');
        console.log(err);
      },
    })
    .render(this.paypalElement.nativeElement);
  }

}
