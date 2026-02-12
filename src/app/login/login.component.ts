import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(public service: ApiService, public cookie: CookieService ) {

  }

  
  public loginFormInfo: FormGroup = new FormGroup({
    email: new FormControl(),
    password: new FormControl(),
  });

  login() {
    console.log();
    this.service.signIn(this.loginFormInfo.value).subscribe((data: any) => {
      console.log(data);
      this.cookie.set('user', data.access_token)
    });
  }
}
