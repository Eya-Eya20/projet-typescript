import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Panier } from '../panier';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrl: './cart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  panier = inject(Panier);
}
