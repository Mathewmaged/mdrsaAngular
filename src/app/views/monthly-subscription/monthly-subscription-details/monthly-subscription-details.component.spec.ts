import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySubscriptionDetailsComponent } from './monthly-subscription-details.component';

describe('MonthlySubscriptionDetailsComponent', () => {
  let component: MonthlySubscriptionDetailsComponent;
  let fixture: ComponentFixture<MonthlySubscriptionDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySubscriptionDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlySubscriptionDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
