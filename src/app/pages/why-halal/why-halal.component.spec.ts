import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyHalalComponent } from './why-halal.component';

describe('WhyHalalComponent', () => {
  let component: WhyHalalComponent;
  let fixture: ComponentFixture<WhyHalalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyHalalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhyHalalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
