import { TestBed } from '@angular/core/testing';

import { Biodata } from './biodata';

describe('Biodata', () => {
  let service: Biodata;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Biodata);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
