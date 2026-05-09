import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeloFormComponent } from './velo-form.component';

describe('VeloFormComponent', () => {
  let component: VeloFormComponent;
  let fixture: ComponentFixture<VeloFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VeloFormComponent]
    });
    fixture = TestBed.createComponent(VeloFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
