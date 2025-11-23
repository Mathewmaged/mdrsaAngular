import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewStudentSheetComponent } from './new-student-sheet.component';

describe('NewStudentSheetComponent', () => {
  let component: NewStudentSheetComponent;
  let fixture: ComponentFixture<NewStudentSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewStudentSheetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewStudentSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
