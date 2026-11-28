import { Injectable, signal, computed } from '@angular/core';
import { Produit } from './produit.model';

@Injectable({
  providedIn: 'root', 
})
export class Panier {
  items = signal<Produit[]>([]);

  sommeProduit = computed(() => this.items().length);

  sommeTHProduit = computed(() =>
    this.items().reduce((sum, p) => sum + p.price, 0)
  );

  ajouterAuPanier(produit: Produit) {
    this.items.update((list) => [...list, produit]);
  }
}
