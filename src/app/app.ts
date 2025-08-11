import { Component, inject, signal } from '@angular/core';
import { Map } from 'ol';
import { AddressListBehavior } from './behavior/address-list-behavior';
import { Address } from './model/address';
import { TourneeCarto } from './tournee-carto/tournee-carto';
import { TourneeList } from './tournee-list/tournee-list';
import { TourneeResultat } from './tournee-resultat/tournee-resultat';
import { TourneeSearch } from './tournee-search/tournee-search';

@Component({
  selector: 'app-root',
  imports: [TourneeSearch, TourneeList, TourneeResultat, TourneeCarto],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  onMapReady($event: Map) {
    throw new Error('Method not implemented.');
  }
  adresseListService = inject(AddressListBehavior);
  isEnable = signal<boolean>(true);
  addressSorted = signal<Address[]>([]);
  addAddress(address: Address) {
    this.adresseListService.pushAddress(address);
  }

  hideSearchAddress(hidden: boolean) {
    this.isEnable.set(hidden);
  }
  getAddressSorted(addressList: Address[]) {
    this.addressSorted.set(addressList);
  }
}
