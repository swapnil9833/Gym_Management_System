import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseClasses } from './browse-classes';

describe('BrowseClasses', () => {
  let component: BrowseClasses;
  let fixture: ComponentFixture<BrowseClasses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowseClasses]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseClasses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
