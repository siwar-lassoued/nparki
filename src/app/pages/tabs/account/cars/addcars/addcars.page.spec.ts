import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddcarsPage } from './addcars.page';

describe('AddcarsPage', () => {
  let component: AddcarsPage;
  let fixture: ComponentFixture<AddcarsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddcarsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
