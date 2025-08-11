import { Component, input } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { Address } from '../model/address';
@Component({
  selector: 'app-tournee-resultat',
  imports: [MatGridListModule],
  templateUrl: './tournee-resultat.html',
  styleUrl: './tournee-resultat.css',
})
export class TourneeResultat {
  addressSorted = input<Address[]>();
}
