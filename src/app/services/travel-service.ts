import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Address } from '../model/address';
@Injectable({
  providedIn: 'root',
})
export class TravelService {
  private httpClient = inject(HttpClient);
  public getTrip(addressList: Address[]) {
    let coordinates: string = '';
    for (let index = 0; index < addressList.length; index++) {
      const address = addressList[index];
      coordinates = coordinates + address.long + ',' + address.lat;
      if (index < addressList.length - 1) {
        coordinates = coordinates + ';';
      }
    }
    console.log(
      'http://router.project-osrm.org/trip/v1/driving/' +
        coordinates +
        '?roundtrip=true&source=first&steps=false&geometries=polyline&overview=simplified&annotations=false',
    );

    let url =
      'http://router.project-osrm.org/trip/v1/driving/' +
      coordinates +
      '?roundtrip=true&source=first&steps=false&geometries=polyline&overview=simplified&annotations=false';
    return this.httpClient.get(url);
  }
}
