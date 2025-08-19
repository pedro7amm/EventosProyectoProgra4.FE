import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TiquetesPage } from './tiquetes.page';

describe('TiquetesPage', () => {
  let component: TiquetesPage;
  let fixture: ComponentFixture<TiquetesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TiquetesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
