import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySubscriptionListComponent } from './monthly-subscription-list.component';

describe('MonthlySubscriptionListComponent', () => {
  let component: MonthlySubscriptionListComponent;
  let fixture: ComponentFixture<MonthlySubscriptionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySubscriptionListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlySubscriptionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
