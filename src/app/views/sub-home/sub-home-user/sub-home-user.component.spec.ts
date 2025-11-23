import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubHomeUserComponent } from './sub-home-user.component';

describe('SubHomeUserComponent', () => {
  let component: SubHomeUserComponent;
  let fixture: ComponentFixture<SubHomeUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubHomeUserComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SubHomeUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
