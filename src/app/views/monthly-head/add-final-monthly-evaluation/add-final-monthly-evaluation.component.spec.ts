import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFinalMonthlyEvaluationComponent } from './add-final-monthly-evaluation.component';

describe('AddFinalMonthlyEvaluationComponent', () => {
  let component: AddFinalMonthlyEvaluationComponent;
  let fixture: ComponentFixture<AddFinalMonthlyEvaluationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFinalMonthlyEvaluationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddFinalMonthlyEvaluationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
