import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrutionStudentSheetDetailsComponent } from './abrution-student-sheet-details.component';

describe('AbrutionStudentSheetDetailsComponent', () => {
  let component: AbrutionStudentSheetDetailsComponent;
  let fixture: ComponentFixture<AbrutionStudentSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbrutionStudentSheetDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AbrutionStudentSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
