import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NumberTrailAdventures } from './number-trail-adventures';

describe('NumberTrailAdventures', () => {
  let component: NumberTrailAdventures;
  let fixture: ComponentFixture<NumberTrailAdventures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberTrailAdventures],
    }).compileComponents();

    fixture = TestBed.createComponent(NumberTrailAdventures);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
