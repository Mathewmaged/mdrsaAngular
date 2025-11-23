import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentclassListComponent } from './studentclass-list.component';

describe('StudentclassListComponent', () => {
  let component: StudentclassListComponent;
  let fixture: ComponentFixture<StudentclassListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentclassListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StudentclassListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
