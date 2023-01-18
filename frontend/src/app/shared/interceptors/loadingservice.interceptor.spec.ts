import { TestBed } from '@angular/core/testing';

import { LoadingserviceInterceptor } from './loadingservice.interceptor';

describe('LoadingserviceInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      LoadingserviceInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: LoadingserviceInterceptor = TestBed.inject(LoadingserviceInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
