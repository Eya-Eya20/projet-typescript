
import { Component, signal, computed } from '@angular/core';

interface Task {
  title: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})

export class TaskList {

  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);

  add(task: Task) {
    this.tasks.update(items => [...items, task]);
  }

  clear() {
    this.tasks.set([]);
  }
}
