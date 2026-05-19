import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WeekplanDashboardComponent } from './weekplan-dashboard.component';

describe('WeekplanDashboardComponent', () => {
  let component: WeekplanDashboardComponent;
  let fixture: ComponentFixture<WeekplanDashboardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WeekplanDashboardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WeekplanDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
