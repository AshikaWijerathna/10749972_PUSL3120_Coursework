import { Component, OnInit } from '@angular/core';
import { LoadingserviceService } from 'src/app/services/loadingservice.service';

@Component({
  selector: 'app-loadingservice',
  templateUrl: './loadingservice.component.html',
  styleUrls: ['./loadingservice.component.css']
})
export class LoadingserviceComponent implements OnInit {

  isLoading!:boolean;
  constructor(private loadingService:LoadingserviceService) {
    loadingService.isloading.subscribe((isLoading) => {
      this.isLoading = isLoading;
    });

   }

  ngOnInit(): void {
  }

}
