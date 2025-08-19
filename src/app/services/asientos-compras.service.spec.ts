import { TestBed } from '@angular/core/testing';

import { AsientosComprasService } from './asientos-compras.service';

describe('AsientosComprasService', () => {
  let service: AsientosComprasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AsientosComprasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
