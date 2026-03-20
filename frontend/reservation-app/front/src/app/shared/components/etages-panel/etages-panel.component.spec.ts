import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtagesPanelComponent } from './etages-panel.component';

describe('EtagesPanelComponent', () => {
  let component: EtagesPanelComponent;
  let fixture: ComponentFixture<EtagesPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtagesPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtagesPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
