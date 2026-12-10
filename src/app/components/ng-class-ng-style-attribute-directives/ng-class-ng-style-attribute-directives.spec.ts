import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgClassNgStyleAttributeDirectives } from './ng-class-ng-style-attribute-directives';

describe('NgClassNgStyleAttributeDirectives', () => {
  let component: NgClassNgStyleAttributeDirectives;
  let fixture: ComponentFixture<NgClassNgStyleAttributeDirectives>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgClassNgStyleAttributeDirectives],
    }).compileComponents();

    fixture = TestBed.createComponent(NgClassNgStyleAttributeDirectives);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
