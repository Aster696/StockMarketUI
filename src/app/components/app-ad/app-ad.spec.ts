import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppAd } from './app-ad';

describe('AppAd', () => {
  let component: AppAd;
  let fixture: ComponentFixture<AppAd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppAd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppAd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
