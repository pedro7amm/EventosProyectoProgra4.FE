import { TestBed } from '@angular/core/testing';

import { TiquetesService } from './tiquetes.service';

describe('TiquetesService', () => {
  let service: TiquetesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TiquetesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
