import { TestBed } from '@angular/core/testing';

import { AddressListBehavior } from './address-list-behavior';

describe('AddressList', () => {
  let service: AddressListBehavior;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddressListBehavior);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
