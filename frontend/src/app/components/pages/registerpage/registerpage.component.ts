import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { ILuserRegister } from 'src/app/shared/interface/ILuserRegister';


@Component({
  selector: 'app-registerpage',
  templateUrl: './registerpage.component.html',
  styleUrls: ['./registerpage.component.css']
})
export class RegisterpageComponent implements OnInit {
  RegisterForm!:FormGroup;
  isSubmitted = false;

  returnUrl = '';


  constructor(private formBuilder:FormBuilder, private userService:UserService, private activatedRoute: ActivatedRoute, private router:Router) { }

  ngOnInit(): void {

    this.RegisterForm = this.formBuilder.group({
      username:['',[Validators.required, Validators.minLength(8)]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.minLength(8)]],
      useraddress:['',[Validators.required,Validators.minLength(10)]]
    });
    this.returnUrl=this.activatedRoute.snapshot.queryParams.returnUrl;
  }

  get fc() {
    return this.RegisterForm.controls;
  }

  submit(){
    this.isSubmitted = true;
    if(this.RegisterForm.invalid) return;

    this.userService.userRegister({
      username: this.fc.username.value,
      email: this.fc.email.value,
      password: this.fc.password.value,
      useraddress: this.fc.useraddress.value
    }).subscribe(()=>{
      this.router.navigateByUrl(this.returnUrl);
    })
  }

}
