import { Component, inject, OnDestroy, output, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { Subscription } from 'rxjs';
import { Address } from '../model/address';
import { Geocode } from '../model/geocode';
import { AddressService } from '../services/address-service';
@Component({
  selector: 'app-tournee-search',
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButton,
    MatError,
    MatListModule,
    MatIconModule,
  ],
  templateUrl: './tournee-search.html',
  styleUrl: './tournee-search.css',
})
export class TourneeSearch implements OnDestroy {
  private addressService = inject(AddressService);
  private formBuilder = inject(FormBuilder);
  private addressServiceSubscription: Subscription | null = null;
  // Form fields
  addressForm: FormGroup = this.formBuilder.group({
    address: ['', Validators.required],
  });

  // Results
  addressListFound = signal<Address[]>([]);
  addressSelected = signal<Address | null>(null);
  address = output<Address>();
  hideSearchAddress = output<boolean>();

  onSubmit(event: Event): void {
    this.addressServiceSubscription = this.addressService
      .getGps(this.addressForm.value['address'])
      .subscribe((data) => {
        let geocode = data as Geocode;
        let list: Address[] = [];
        if (geocode.features.length > 0) {
          for (let index = 0; index < geocode.features.length; index++) {
            const res = geocode.features[index];
            let ad = new Address();
            ad.label = res.properties.label;
            ad.long = res.geometry.coordinates[0];
            ad.lat = res.geometry.coordinates[1];
            list.push(ad);
          }
          if (list.length == 1) this.addressSelected.set(list[0]);
          this.addressListFound.set(list);
        }
      });
  }

  setAddress(addresses: Address[]) {
    if (addresses && addresses.length > 0)
      this.addressSelected.set(addresses[0]);
  }

  addAddress() {
    if (this.addressSelected()) {
      this.address.emit(Object.assign({}, this.addressSelected()));
      this.clearSearch();
    }
  }

  hideSearch() {
    this.hideSearchAddress.emit(true);
  }

  clearSearch() {
    this.addressForm.controls['address'].setValue('');
    this.addressSelected.set(null);
    this.addressListFound.set([]);
  }

  ngOnDestroy(): void {
    this.addressServiceSubscription?.unsubscribe();
  }
}
