import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModelorderService } from 'src/app/services/modelorder.service';
import { Order } from 'src/app/shared/model/tagOrder';

@Component({
  selector: 'app-ordercre',
  templateUrl: './ordercre.component.html',
  styleUrls: ['./ordercre.component.css']
})
export class OrdercreComponent implements OnInit {

  order!:Order;
  constructor(activatedRoute:ActivatedRoute,modelorderService: ModelorderService) {
    const params = activatedRoute.snapshot.params;
    if(!params.orderId) return;

    modelorderService.trackorderById(params.orderId).subscribe(order => {
      this.order = order;
    })
 }
  ngOnInit(): void {
  }

}
