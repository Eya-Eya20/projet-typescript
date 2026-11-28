import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

@Component({
  selector: 'app-catalogue',
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalogue {
  products = signal<Product[]>([
    { id: 1, name: 'Clavier Mécanique', price: 450, category: 'Accessoires' },
    { id: 2, name: 'Souris Sans Fil', price: 220, category: 'Accessoires' },
    { id: 3, name: 'Écran 24 pouces', price: 1800, category: 'Moniteurs' },
  ]);
}
