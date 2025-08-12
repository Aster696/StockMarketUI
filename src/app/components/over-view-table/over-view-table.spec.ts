import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverViewTable } from './over-view-table';

describe('OverViewTable', () => {
  let component: OverViewTable;
  let fixture: ComponentFixture<OverViewTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverViewTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OverViewTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
