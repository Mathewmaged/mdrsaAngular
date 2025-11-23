import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFinalMonthlyEvaluationComponent } from './details-final-monthly-evaluation.component';

describe('DetailsFinalMonthlyEvaluationComponent', () => {
  let component: DetailsFinalMonthlyEvaluationComponent;
  let fixture: ComponentFixture<DetailsFinalMonthlyEvaluationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFinalMonthlyEvaluationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFinalMonthlyEvaluationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
