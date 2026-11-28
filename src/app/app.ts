import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Courses } from './courses/courses';
import { Catalogue } from './catalogue/catalogue';
import { Cart } from './cart/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Courses, Catalogue, Cart],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}