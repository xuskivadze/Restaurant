import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CardComponent } from './card/card.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    { path: '', component: HomeComponent},
    { path: 'card', component: CardComponent},
    { path: 'register', component: RegisterComponent},
    { path: 'login', component: LoginComponent},
    
];
