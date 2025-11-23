import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeMonthlySubscriptionComponent } from './sub-home-monthly-subscription.component';

describe('SubHomeMonthlySubscriptionComponent', () => {
  let component: SubHomeMonthlySubscriptionComponent;
  let fixture: ComponentFixture<SubHomeMonthlySubscriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeMonthlySubscriptionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeMonthlySubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
