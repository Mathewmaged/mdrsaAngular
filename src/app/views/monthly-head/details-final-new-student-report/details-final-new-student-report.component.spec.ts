import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFinalNewStudentReportComponent } from './details-final-new-student-report.component';

describe('DetailsFinalNewStudentReportComponent', () => {
  let component: DetailsFinalNewStudentReportComponent;
  let fixture: ComponentFixture<DetailsFinalNewStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFinalNewStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFinalNewStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
