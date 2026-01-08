import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgriculteurListComponent } from './agriculteur-list.component';

describe('AgriculteurListComponent', () => {
  let component: AgriculteurListComponent;
  let fixture: ComponentFixture<AgriculteurListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgriculteurListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgriculteurListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
