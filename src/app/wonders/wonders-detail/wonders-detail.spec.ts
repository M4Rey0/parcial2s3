import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WondersDetail } from './wonders-detail';

describe('WondersDetail', () => {
  let component: WondersDetail;
  let fixture: ComponentFixture<WondersDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WondersDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WondersDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
