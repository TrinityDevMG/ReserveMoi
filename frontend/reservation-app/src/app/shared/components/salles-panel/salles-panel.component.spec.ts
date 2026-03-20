import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SallesPanelComponent } from './salles-panel.component';

describe('SallesPanelComponent', () => {
  let component: SallesPanelComponent;
  let fixture: ComponentFixture<SallesPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SallesPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SallesPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
