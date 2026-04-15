import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.html',
  styleUrls: ['./profil.css']
})
export class ProfilComponent {
  // 7. Propriétés du profil
  nom: string = 'YOUSSEF';
  prenom: string = 'ERRAMI';
  email: string = 'youssef.errami@email.com';
  niveau: string = 'Avancé';
}