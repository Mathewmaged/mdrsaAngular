import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeBranchComponent } from './sub-home-branch.component';

describe('SubHomeBranchComponent', () => {
  let component: SubHomeBranchComponent;
  let fixture: ComponentFixture<SubHomeBranchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeBranchComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeBranchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
