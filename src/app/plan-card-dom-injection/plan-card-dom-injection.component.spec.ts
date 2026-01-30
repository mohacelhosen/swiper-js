import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanCardDomInjectionComponent } from './plan-card-dom-injection.component';

describe('PlanCardDomInjectionComponent', () => {
  let component: PlanCardDomInjectionComponent;
  let fixture: ComponentFixture<PlanCardDomInjectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlanCardDomInjectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanCardDomInjectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
