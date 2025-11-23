import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeHeadComponent } from './sub-home-head.component';

describe('SubHomeHeadComponent', () => {
  let component: SubHomeHeadComponent;
  let fixture: ComponentFixture<SubHomeHeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeHeadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeHeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
