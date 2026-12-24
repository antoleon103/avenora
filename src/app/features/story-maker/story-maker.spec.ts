import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoryMaker } from './story-maker';

describe('StoryMaker', () => {
  let component: StoryMaker;
  let fixture: ComponentFixture<StoryMaker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoryMaker],
    }).compileComponents();

    fixture = TestBed.createComponent(StoryMaker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
