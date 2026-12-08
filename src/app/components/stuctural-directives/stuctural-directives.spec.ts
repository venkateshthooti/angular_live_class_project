import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StucturalDirectives } from './stuctural-directives';

describe('StucturalDirectives', () => {
  let component: StucturalDirectives;
  let fixture: ComponentFixture<StucturalDirectives>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StucturalDirectives],
    }).compileComponents();

    fixture = TestBed.createComponent(StucturalDirectives);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
