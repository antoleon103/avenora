import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WordDetective } from './word-detective';

describe('WordDetective', () => {
  let component: WordDetective;
  let fixture: ComponentFixture<WordDetective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WordDetective],
    }).compileComponents();

    fixture = TestBed.createComponent(WordDetective);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
