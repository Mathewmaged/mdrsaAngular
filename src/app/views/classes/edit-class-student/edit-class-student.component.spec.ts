import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditClassStudentComponent } from './edit-class-student.component';

describe('EditClassStudentComponent', () => {
  let component: EditClassStudentComponent;
  let fixture: ComponentFixture<EditClassStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditClassStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditClassStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
