import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Produit } from '../produit.model';
import { ProduitComponent } from '../produit/produit';
import { Panier } from '../panier';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalogue {
  private panier = inject(Panier);

  products = signal<Produit[]>([
    { id: 1, name: 'Clavier Mécanique', price: 450, category: 'Accessoires' },
    { id: 2, name: 'Souris Sans Fil', price: 220, category: 'Accessoires' },
    { id: 3, name: 'Écran 24 pouces', price: 1800, category: 'Moniteurs' },
  ]);

  onAjouter(produit: Produit) {
    this.panier.ajouterAuPanier(produit);
  }
}