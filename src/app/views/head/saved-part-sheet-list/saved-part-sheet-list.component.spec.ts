import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedPartSheetListComponent } from './saved-part-sheet-list.component';

describe('SavedPartSheetListComponent', () => {
  let component: SavedPartSheetListComponent;
  let fixture: ComponentFixture<SavedPartSheetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedPartSheetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SavedPartSheetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
