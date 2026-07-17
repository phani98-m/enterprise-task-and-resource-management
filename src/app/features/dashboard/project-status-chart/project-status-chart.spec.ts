import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectStatusChart } from './project-status-chart';

describe('ProjectStatusChart', () => {
  let component: ProjectStatusChart;
  let fixture: ComponentFixture<ProjectStatusChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectStatusChart],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectStatusChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
