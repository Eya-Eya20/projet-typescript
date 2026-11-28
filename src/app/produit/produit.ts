import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Produit } from '../produit.model';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.html',
  styleUrl: './produit.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProduitComponent {
  produit = input.required<Produit>();
  ajouter = output<Produit>();

  onAjouter() {
    this.ajouter.emit(this.produit());
  }
}