import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatternPuzzle } from './pattern-puzzle';

describe('PatternPuzzle', () => {
  let component: PatternPuzzle;
  let fixture: ComponentFixture<PatternPuzzle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatternPuzzle],
    }).compileComponents();

    fixture = TestBed.createComponent(PatternPuzzle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
