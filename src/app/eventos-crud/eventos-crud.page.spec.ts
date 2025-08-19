import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventosCrudPage } from './eventos-crud.page';

describe('EventosCrudPage', () => {
  let component: EventosCrudPage;
  let fixture: ComponentFixture<EventosCrudPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EventosCrudPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
