import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Address } from '../model/address';

@Injectable({
  providedIn: 'root',
})
export class AddressListBehavior {
  constructor() {}
  private addressList: Address[] = [];
  private addressListSource = new BehaviorSubject(this.addressList);
  addresses = this.addressListSource.asObservable();

  pushAddress(address: Address) {
    if (
      this.addressList.length == 0 ||
      (this.addressList.length > 0 &&
        this.addressList.find((ad) => ad.label === address.label) == null)
    ) {
      address.order = this.addressList.length + 1;
      this.addressList.push(address);
      this.addressListSource.next(this.addressList);
    } else {
      console.log('Existe déjà');
    }
  }
  deleteAddress(index: number) {
    this.addressList = this.addressList.filter(
      (ad) => ad.label !== this.addressList[index].label,
    );
    this.addressList = this.addressList.slice(index, 1);
    this.addressListSource.next(this.addressList);
  }
  clearAddress() {
    this.addressList = [];
    this.addressListSource.next(this.addressList);
  }
}
