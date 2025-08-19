import { TestBed } from '@angular/core/testing';

import { CategoriaAsientosService } from './categoria-asientos.service';

describe('CategoriaAsientosService', () => {
  let service: CategoriaAsientosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CategoriaAsientosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
