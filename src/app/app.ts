import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Courses } from './courses/courses';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Courses, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}