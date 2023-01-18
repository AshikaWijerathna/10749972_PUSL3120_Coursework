import { Component,EventEmitter, Input, OnInit, Output} from '@angular/core';


@Component({
  selector: 'app-helpbtn',
  templateUrl: './helpbtn.component.html',
  styleUrls: ['./helpbtn.component.css']
})
export class HelpbtnComponent implements OnInit {

  @Input()
  type: 'submit' | 'button' = 'submit';
  @Input()
  text:string = 'Submit';
  @Input()
  bgColor = '#008080';
  @Input()
  color = 'white';
  @Input()
  fontSizeRem = 1.3;
  @Input()
  widthrem = 12;
  @Output()
  onClick = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
  }

}
