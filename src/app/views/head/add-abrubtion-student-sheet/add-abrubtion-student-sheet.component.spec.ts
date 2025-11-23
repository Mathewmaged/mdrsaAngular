import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAbrubtionStudentSheetComponent } from './add-abrubtion-student-sheet.component';

describe('AddAbrubtionStudentSheetComponent', () => {
  let component: AddAbrubtionStudentSheetComponent;
  let fixture: ComponentFixture<AddAbrubtionStudentSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAbrubtionStudentSheetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddAbrubtionStudentSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
