import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-helpinput',
  templateUrl: './helpinput.component.html',
  styleUrls: ['./helpinput.component.css']
})
export class HelpinputComponent implements OnInit {

  @Input()
  control!:AbstractControl;
  @Input()
  error:boolean=true;
  @Input()
  label!:string;
  @Input()
  type:'text' | 'password' | 'email' = 'text';

  get formControl(){
    return this.control as FormControl;
  }

  constructor() { }

  ngOnInit(): void {
  }

}
