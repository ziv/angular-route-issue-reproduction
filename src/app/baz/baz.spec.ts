import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Baz } from './baz';

describe('Baz', () => {
  let component: Baz;
  let fixture: ComponentFixture<Baz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Baz]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Baz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
