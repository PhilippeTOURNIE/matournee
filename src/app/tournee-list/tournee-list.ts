import {
  Component,
  inject,
  OnDestroy,
  OnInit,
  output,
  signal,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { Subscription } from 'rxjs';
import { AddressListBehavior } from '../behavior/address-list-behavior';
import { Address } from '../model/address';
import { RootObject } from '../model/trip';
import { TravelService } from '../services/travel-service';
@Component({
  selector: 'app-tournee-list',
  imports: [
    MatSelectModule,
    MatFormFieldModule,
    MatGridListModule,
    MatIconModule,
    MatButton,
  ],
  templateUrl: './tournee-list.html',
  styleUrl: './tournee-list.css',
})
export class TourneeList implements OnInit, OnDestroy {
  addAddressEnable = output<boolean>();
  addressListService = inject(AddressListBehavior);
  travelService = inject(TravelService);
  travelSubscription: Subscription | null = null;
  addressList = signal<Address[]>([]);
  addressSorted = output<Address[]>();
  addressStart: Address | null = null;

  ngOnInit(): void {
    this.addressListService.addresses.subscribe((data) => {
      this.addressList.set(data as Address[]);
    });
  }

  deleteAddress(index: number) {
    this.addressListService.deleteAddress(index);
  }

  showSearchAddress() {
    this.addAddressEnable.emit(false);
  }

  calculate() {
    if (this.addressStart === null) {
      return;
    }
    this.addAddressEnable.emit(true);
    let sortList: Address[] = [];
    sortList = [
      ...[this.addressStart!],
      ...this.addressList().filter((a) => a.label !== this.addressStart?.label),
    ];
    this.travelSubscription = this.travelService
      .getTrip(sortList)
      .subscribe((data) => {
        console.log(data);
        let rootObject = data as RootObject;
        if (rootObject.code == 'Ok') {
          // sort result
          let sortedWaypoints = rootObject.waypoints.sort((x, y) =>
            x.waypoint_index > y.waypoint_index ? 1 : -1,
          );
          let s = [];
          for (let index = 0; index < sortedWaypoints.length; index++) {
            const element = sortedWaypoints[index];
            let t = this.addressList().find(
              (x) =>
                this.round(x.long) == this.round(element.location[0]) &&
                this.round(x.lat) == this.round(element.location[1]),
            );
            t!.order = index + 1;
            s.push(t as Address);
          }
          this.addressSorted.emit(s);
        } else {
          //todo message d'alerte
        }
      });
  }

  round(val: number): string {
    return (Math.round(val * 100) / 100).toFixed(3);
  }
  ngOnDestroy(): void {
    this.travelSubscription?.unsubscribe();
  }

  reset() {
    this.addAddressEnable.emit(true);
    this.addressList.set([]);
    this.addressSorted.emit([]);
    this.addressListService.clearAddress();
  }
}
