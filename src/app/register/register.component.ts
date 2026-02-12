import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  constructor(public service: ApiService) {}


  public registerFormInfo: FormGroup = new FormGroup( {
    firstName: new FormControl('', Validators.required),
    lastName : new FormControl(),
    age : new FormControl(),
    email : new FormControl('', [Validators.required,Validators.email]),
    password : new FormControl(),
    address : new FormControl( ),
    phone : new FormControl("+995"),
    zipcode : new FormControl(),
    avatar: new FormControl(),
    gender : new FormControl(),
  } )

  register() {
    console.log();
    this.service.signUp(this.registerFormInfo.value).subscribe( (data:any) => {
      console.log(data);
      
    } )
  }

  

  
}
