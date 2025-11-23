import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateMonthlySubscriptionComponent } from './update-monthly-subscription.component';

describe('UpdateMonthlySubscriptionComponent', () => {
  let component: UpdateMonthlySubscriptionComponent;
  let fixture: ComponentFixture<UpdateMonthlySubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMonthlySubscriptionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UpdateMonthlySubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
