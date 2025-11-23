import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewStudentSheetDetailsComponent } from './new-student-sheet-details.component';

describe('NewStudentSheetDetailsComponent', () => {
  let component: NewStudentSheetDetailsComponent;
  let fixture: ComponentFixture<NewStudentSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewStudentSheetDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewStudentSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
