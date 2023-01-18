import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpinputComponent } from './helpinput.component';

describe('HelpinputComponent', () => {
  let component: HelpinputComponent;
  let fixture: ComponentFixture<HelpinputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HelpinputComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
