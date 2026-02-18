import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AComponent } from './acomponent/acomponent';
import { ComponentB } from './component-b/component-b';
@Component({
  selector: 'root-directive',
  imports: [RouterOutlet, AComponent, ComponentB], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name:string = "Nehir";
  age:number = 21;
  protected readonly title = signal('my-first-app');
}
