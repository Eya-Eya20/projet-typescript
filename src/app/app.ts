import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Courses } from './courses/courses';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Courses],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}