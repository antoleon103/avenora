import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ForParents } from './for-parents';

describe('ForParents', () => {
  let component: ForParents;
  let fixture: ComponentFixture<ForParents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForParents],
    }).compileComponents();

    fixture = TestBed.createComponent(ForParents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
