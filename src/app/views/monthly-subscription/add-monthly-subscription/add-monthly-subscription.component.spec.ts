import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMonthlySubscriptionComponent } from './add-monthly-subscription.component';

describe('AddMonthlySubscriptionComponent', () => {
  let component: AddMonthlySubscriptionComponent;
  let fixture: ComponentFixture<AddMonthlySubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMonthlySubscriptionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMonthlySubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
