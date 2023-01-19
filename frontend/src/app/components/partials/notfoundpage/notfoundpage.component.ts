import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-notfoundpage',
  templateUrl: './notfoundpage.component.html',
  styleUrls: ['./notfoundpage.component.css']
})
export class NotfoundpageComponent implements OnInit {

  @Input()
  visiblepart = false;
  @Input()
  notFoundMesspart = "Nothing related found!";
  @Input()
  resetText = "Reset text";
  @Input()
  resetRoute = "/"




  constructor() { }

  ngOnInit(): void {
  }

}
