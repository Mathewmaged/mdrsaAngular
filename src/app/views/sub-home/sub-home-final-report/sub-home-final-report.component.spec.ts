import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeFinalReportComponent } from './sub-home-final-report.component';

describe('SubHomeFinalReportComponent', () => {
  let component: SubHomeFinalReportComponent;
  let fixture: ComponentFixture<SubHomeFinalReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeFinalReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeFinalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
