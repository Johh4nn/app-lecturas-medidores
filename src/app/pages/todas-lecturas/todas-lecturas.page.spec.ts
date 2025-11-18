import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodasLecturasPage } from './todas-lecturas.page';

describe('TodasLecturasPage', () => {
  let component: TodasLecturasPage;
  let fixture: ComponentFixture<TodasLecturasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TodasLecturasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
