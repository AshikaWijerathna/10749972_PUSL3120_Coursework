import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadingserviceComponent } from './loadingservice.component';

describe('LoadingserviceComponent', () => {
  let component: LoadingserviceComponent;
  let fixture: ComponentFixture<LoadingserviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoadingserviceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoadingserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
