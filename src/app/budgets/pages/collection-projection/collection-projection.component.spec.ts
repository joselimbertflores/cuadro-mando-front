import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionProjectionComponent } from './collection-projection.component';

describe('CollectionProjectionComponent', () => {
  let component: CollectionProjectionComponent;
  let fixture: ComponentFixture<CollectionProjectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CollectionProjectionComponent]
    });
    fixture = TestBed.createComponent(CollectionProjectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
