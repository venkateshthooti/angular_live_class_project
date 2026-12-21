import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildReactiveBasic } from './child-reactive-basic';

describe('ChildReactiveBasic', () => {
  let component: ChildReactiveBasic;
  let fixture: ComponentFixture<ChildReactiveBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildReactiveBasic],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildReactiveBasic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
