import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalMonthlyEvaluationComponent } from './final-monthly-evaluation.component';

describe('FinalMonthlyEvaluationComponent', () => {
  let component: FinalMonthlyEvaluationComponent;
  let fixture: ComponentFixture<FinalMonthlyEvaluationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalMonthlyEvaluationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalMonthlyEvaluationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
