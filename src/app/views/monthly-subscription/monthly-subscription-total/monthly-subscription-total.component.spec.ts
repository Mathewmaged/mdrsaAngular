import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySubscriptionTotalComponent } from './monthly-subscription-total.component';

describe('MonthlySubscriptionTotalComponent', () => {
  let component: MonthlySubscriptionTotalComponent;
  let fixture: ComponentFixture<MonthlySubscriptionTotalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySubscriptionTotalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlySubscriptionTotalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
