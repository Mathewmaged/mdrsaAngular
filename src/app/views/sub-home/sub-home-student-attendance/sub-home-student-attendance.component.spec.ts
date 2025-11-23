import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeStudentAttendanceComponent } from './sub-home-student-attendance.component';

describe('SubHomeStudentAttendanceComponent', () => {
  let component: SubHomeStudentAttendanceComponent;
  let fixture: ComponentFixture<SubHomeStudentAttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeStudentAttendanceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeStudentAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
