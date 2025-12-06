import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentMonthlyScriptionLogsComponent } from './student-monthly-scription-logs.component';

describe('StudentMonthlyScriptionLogsComponent', () => {
  let component: StudentMonthlyScriptionLogsComponent;
  let fixture: ComponentFixture<StudentMonthlyScriptionLogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentMonthlyScriptionLogsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StudentMonthlyScriptionLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
