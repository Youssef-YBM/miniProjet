import { Component } from '@angular/core';
import { ProfilComponent } from './profil/profil';  // 1. Import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProfilComponent],  // 2. Ajout dans imports
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Propriétés exercice 1
  prenom: string = 'Youssef';
  noteMax: number = 20;
  estEtudiant: boolean = true;
}