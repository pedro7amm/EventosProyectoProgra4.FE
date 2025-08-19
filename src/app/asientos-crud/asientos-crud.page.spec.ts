import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsientosCrudPage } from './asientos-crud.page';

describe('AsientosCrudPage', () => {
  let component: AsientosCrudPage;
  let fixture: ComponentFixture<AsientosCrudPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AsientosCrudPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
