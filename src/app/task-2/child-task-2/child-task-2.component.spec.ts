import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildTask2Component } from './child-task-2.component';

describe('ChildTask2Component', () => {
  let component: ChildTask2Component;
  let fixture: ComponentFixture<ChildTask2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildTask2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildTask2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
