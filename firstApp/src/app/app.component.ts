import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { SidbarComponent } from './components/sidbar/sidbar.component';
import { MainComponent } from './components/main/main.component';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  heading: string = 'land gold'
  firstTitle: string = 'welcom from nti'
  title = 'firstApp';
  isActive: boolean = false;
}
