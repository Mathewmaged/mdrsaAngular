import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnddedReportSheetDetailsComponent } from './endded-report-sheet-details.component';

describe('EnddedReportSheetDetailsComponent', () => {
  let component: EnddedReportSheetDetailsComponent;
  let fixture: ComponentFixture<EnddedReportSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnddedReportSheetDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EnddedReportSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
