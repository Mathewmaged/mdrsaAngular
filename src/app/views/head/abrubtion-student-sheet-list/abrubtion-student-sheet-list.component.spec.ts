import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrubtionStudentSheetListComponent } from './abrubtion-student-sheet-list.component';

describe('AbrubtionStudentSheetListComponent', () => {
  let component: AbrubtionStudentSheetListComponent;
  let fixture: ComponentFixture<AbrubtionStudentSheetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbrubtionStudentSheetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AbrubtionStudentSheetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
