import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalFormBasic } from './signal-form-basic';

describe('SignalFormBasic', () => {
  let component: SignalFormBasic;
  let fixture: ComponentFixture<SignalFormBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormBasic],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalFormBasic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
