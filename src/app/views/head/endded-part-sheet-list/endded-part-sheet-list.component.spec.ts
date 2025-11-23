import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnddedPartSheetListComponent } from './endded-part-sheet-list.component';

describe('EnddedPartSheetListComponent', () => {
  let component: EnddedPartSheetListComponent;
  let fixture: ComponentFixture<EnddedPartSheetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnddedPartSheetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EnddedPartSheetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
