import { Component, inject } from '@angular/core';
import { Cartservice } from '../../service/cartservice';

@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  cart = inject(Cartservice);
}
