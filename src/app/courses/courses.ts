
import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})

export class Courses {

  // Déclarer un signal
  courses = signal<string[]>([
    'Angular',
    'Python',
    'Java'
  ]);

  // Calculer le nombre de cours
  count = computed(() => this.courses().length);

  // Ajouter un cours
  addCourse() {
    this.courses.update(items => [...items, 'React']);
  }

  // Supprimer tous les cours
  clearCourses() {
    this.courses.set([]);
  }
}

