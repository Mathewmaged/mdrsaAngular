import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeUserAttendanceComponent } from './sub-home-user-attendance.component';

describe('SubHomeUserAttendanceComponent', () => {
  let component: SubHomeUserAttendanceComponent;
  let fixture: ComponentFixture<SubHomeUserAttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeUserAttendanceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeUserAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
