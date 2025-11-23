import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeDailyComponent } from './sub-home-daily.component';

describe('SubHomeDailyComponent', () => {
  let component: SubHomeDailyComponent;
  let fixture: ComponentFixture<SubHomeDailyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeDailyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeDailyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
