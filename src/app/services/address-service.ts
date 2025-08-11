import { HttpClient, HttpUrlEncodingCodec } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AddressService {
  private httpClient = inject(HttpClient);
  public getGps(address: string) {
    let httpUrlEncodingCodec: HttpUrlEncodingCodec = new HttpUrlEncodingCodec();
    let encodeAddress = httpUrlEncodingCodec.encodeKey(address);
    return this.httpClient.get(
      'https://api-adresse.data.gouv.fr/search/?q=' +
        encodeAddress +
        '&limit=5',
    );
  }
}
