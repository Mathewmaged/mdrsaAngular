import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFinalEnddedPartsReportComponent } from './details-final-endded-parts-report.component';

describe('DetailsFinalEnddedPartsReportComponent', () => {
  let component: DetailsFinalEnddedPartsReportComponent;
  let fixture: ComponentFixture<DetailsFinalEnddedPartsReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFinalEnddedPartsReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFinalEnddedPartsReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
