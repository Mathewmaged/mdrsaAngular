import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFinalEnddedPartsReportComponent } from './add-final-endded-parts-report.component';

describe('AddFinalEnddedPartsReportComponent', () => {
  let component: AddFinalEnddedPartsReportComponent;
  let fixture: ComponentFixture<AddFinalEnddedPartsReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFinalEnddedPartsReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddFinalEnddedPartsReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
