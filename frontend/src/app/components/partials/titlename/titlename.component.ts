import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-titlename',
  templateUrl: './titlename.component.html',
  styleUrls: ['./titlename.component.css']
})
export class TitlenameComponent implements OnInit {

  constructor() { }

  @Input()
  title!: string;

  @Input()
  margin? = '1rem 0 1rem 0.2rem';

  @Input()
  fontSize? = '1.7rem';

  ngOnInit(): void {
  }

}
