import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PriorityDashboardComponent } from './priority-dashboard.component';

describe('PriorityDashboardComponent', () => {
  let component: PriorityDashboardComponent;
  let fixture: ComponentFixture<PriorityDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PriorityDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PriorityDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
