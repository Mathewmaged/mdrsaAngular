import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEnddedPartsSheetComponent } from './add-endded-parts-sheet.component';

describe('AddEnddedPartsSheetComponent', () => {
  let component: AddEnddedPartsSheetComponent;
  let fixture: ComponentFixture<AddEnddedPartsSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEnddedPartsSheetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddEnddedPartsSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
