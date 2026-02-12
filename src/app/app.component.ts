import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./navbar/navbar.component";
import { FuterComponent } from "./futer/futer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FuterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'restorans';
}
