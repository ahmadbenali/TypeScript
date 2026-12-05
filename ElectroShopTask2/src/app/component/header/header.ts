import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  styleUrl: './header.css',
  //templateUrl: './header.html'
  template: `
  <div class="header">
    <h1>{{name}}</h1>
    <p>{{welcome}}</p>
    <p>{{log}}</p>
  </div>
  `
})
export class Header {
 
  name:string = "Apple store";
  welcome:string = "Welcome to our store";
  log:string = "Everything You Need in One Place"

}
