import { Component } from '@angular/core';
export class TaskList {
  tasks=[
    { id:1, title:'Lire le cours Angulaire'},
    { id:2, title:'Installer le CLI'},
  ];
  viderListe() {
    this.tasks=[];
  }
}
