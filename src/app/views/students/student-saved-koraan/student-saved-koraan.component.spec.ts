import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentSavedKoraanComponent } from './student-saved-koraan.component';

describe('StudentSavedKoraanComponent', () => {
  let component: StudentSavedKoraanComponent;
  let fixture: ComponentFixture<StudentSavedKoraanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentSavedKoraanComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StudentSavedKoraanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
