import { TestBed } from '@angular/core/testing';

import { ModelorderService } from './modelorder.service';

describe('ModelorderService', () => {
  let service: ModelorderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModelorderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
