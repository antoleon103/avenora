import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildProfiles } from './child-profiles';

describe('ChildProfiles', () => {
  let component: ChildProfiles;
  let fixture: ComponentFixture<ChildProfiles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildProfiles],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildProfiles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
