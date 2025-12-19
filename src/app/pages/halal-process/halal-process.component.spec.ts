import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HalalProcessComponent } from './halal-process.component';

describe('HalalProcessComponent', () => {
  let component: HalalProcessComponent;
  let fixture: ComponentFixture<HalalProcessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HalalProcessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HalalProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
