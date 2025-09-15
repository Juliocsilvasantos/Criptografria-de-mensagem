import { TestBed } from '@angular/core/testing';

import { Criptografia } from './criptografia';

describe('Criptografia', () => {
  let service: Criptografia;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Criptografia);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
