import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalEnddedPartsReportComponent } from './final-endded-parts-report.component';

describe('FinalEnddedPartsReportComponent', () => {
  let component: FinalEnddedPartsReportComponent;
  let fixture: ComponentFixture<FinalEnddedPartsReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalEnddedPartsReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalEnddedPartsReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
