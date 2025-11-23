import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeClassComponent } from './sub-home-class.component';

describe('SubHomeClassComponent', () => {
  let component: SubHomeClassComponent;
  let fixture: ComponentFixture<SubHomeClassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeClassComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeClassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
