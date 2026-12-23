import { TestBed } from '@angular/core/testing';
import { ActivityProgress } from './activity-progress';

describe('ActivityProgress', () => {
  let service: ActivityProgress;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActivityProgress);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
