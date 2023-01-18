import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModelorderService } from 'src/app/services/modelorder.service';
import { Order } from 'src/app/shared/model/tagOrder';

@Component({
  selector: 'app-pay',
  templateUrl: './pay.component.html',
  styleUrls: ['./pay.component.css']
})
export class PayComponent implements OnInit {

  order:Order = new Order();

  constructor(modelorderService:ModelorderService, router:Router) {
    modelorderService.getcurrentuserOrder().subscribe({
      next: (order) =>{
        this.order = order;
      },
      error:()=>{
        router.navigateByUrl('/ordercheckout');
      }
    })
  }
  ngOnInit(): void {
  }

}
