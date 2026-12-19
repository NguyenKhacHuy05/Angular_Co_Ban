import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveEdit } from './live-edit';

describe('LiveEdit', () => {
  let component: LiveEdit;
  let fixture: ComponentFixture<LiveEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(LiveEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
