import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpensesLogsComponent } from './expenses-logs.component';

describe('ExpensesLogsComponent', () => {
  let component: ExpensesLogsComponent;
  let fixture: ComponentFixture<ExpensesLogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpensesLogsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExpensesLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
