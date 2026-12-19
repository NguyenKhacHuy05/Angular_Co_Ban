import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProduce } from './add-produce';

describe('AddProduce', () => {
  let component: AddProduce;
  let fixture: ComponentFixture<AddProduce>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddProduce],
    }).compileComponents();

    fixture = TestBed.createComponent(AddProduce);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
