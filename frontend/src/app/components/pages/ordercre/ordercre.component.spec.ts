import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdercreComponent } from './ordercre.component';

describe('OrdercreComponent', () => {
  let component: OrdercreComponent;
  let fixture: ComponentFixture<OrdercreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrdercreComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrdercreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
