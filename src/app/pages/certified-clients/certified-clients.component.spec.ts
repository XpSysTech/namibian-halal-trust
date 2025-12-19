import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertifiedClientsComponent } from './certified-clients.component';

describe('CertifiedClientsComponent', () => {
  let component: CertifiedClientsComponent;
  let fixture: ComponentFixture<CertifiedClientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CertifiedClientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CertifiedClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
