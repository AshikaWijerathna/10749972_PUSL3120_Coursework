import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-loginhelp',
  templateUrl: './loginhelp.component.html',
  styleUrls: ['./loginhelp.component.css']
})
export class LoginhelpComponent implements OnInit {

  @Input()
  label!:string;
  @Input()
  bgColor = 'white';
  constructor() { }

  ngOnInit(): void {
  }

}
