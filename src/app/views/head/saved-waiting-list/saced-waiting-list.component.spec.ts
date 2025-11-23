import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SacedWaitingListComponent } from './saced-waiting-list.component';

describe('SacedWaitingListComponent', () => {
  let component: SacedWaitingListComponent;
  let fixture: ComponentFixture<SacedWaitingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SacedWaitingListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SacedWaitingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
