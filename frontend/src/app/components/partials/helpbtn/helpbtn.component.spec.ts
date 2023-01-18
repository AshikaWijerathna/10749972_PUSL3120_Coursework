import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpbtnComponent } from './helpbtn.component';

describe('HelpbtnComponent', () => {
  let component: HelpbtnComponent;
  let fixture: ComponentFixture<HelpbtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HelpbtnComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpbtnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
