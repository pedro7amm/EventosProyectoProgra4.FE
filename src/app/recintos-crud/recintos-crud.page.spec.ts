import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecintosCrudPage } from './recintos-crud.page';

describe('RecintosCrudPage', () => {
  let component: RecintosCrudPage;
  let fixture: ComponentFixture<RecintosCrudPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RecintosCrudPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
