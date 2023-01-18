import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl } from '@angular/forms';

const VALIDA:any = {
  required: 'required',
  email: 'Please enter the correct email',
  minlength: 'Field is too short',
  notMatch: 'password and confrm password cant match '
}

@Component({
  selector: 'app-helpvalidation',
  templateUrl: './helpvalidation.component.html',
  styleUrls: ['./helpvalidation.component.css']
})
export class HelpvalidationComponent implements OnInit,OnChanges {
  @Input()
  control!:AbstractControl;
  @Input()
  error:boolean=true;
  errorsm: string[] = [];

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    this.validation();
  }

  ngOnInit(): void {
    this.control.statusChanges.subscribe(()=> {
      this.validation();
    });
    this.control.valueChanges.subscribe(()=> {
      this.validation();
    })
  }
  validation(){
    const errors = this.control.errors;
    if(!errors){
      this.errorsm = [];
      return;
    }

    const erKey = Object.keys(errors);
    this.errorsm = erKey.map(key => VALIDA[key]);

  }

}
