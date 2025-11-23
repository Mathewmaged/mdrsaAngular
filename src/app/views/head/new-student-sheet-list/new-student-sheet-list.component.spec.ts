import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewStudentSheetListComponent } from './new-student-sheet-list.component';

describe('NewStudentSheetListComponent', () => {
  let component: NewStudentSheetListComponent;
  let fixture: ComponentFixture<NewStudentSheetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewStudentSheetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NewStudentSheetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
