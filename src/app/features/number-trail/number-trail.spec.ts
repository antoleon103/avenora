import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NumberTrail } from './number-trail';

describe('NumberTrail', () => {
  let component: NumberTrail;
  let fixture: ComponentFixture<NumberTrail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberTrail],
    }).compileComponents();

    fixture = TestBed.createComponent(NumberTrail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
