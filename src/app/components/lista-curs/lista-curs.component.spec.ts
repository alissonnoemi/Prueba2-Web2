import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCursComponent } from './lista-curs.component';

describe('ListaCursComponent', () => {
  let component: ListaCursComponent;
  let fixture: ComponentFixture<ListaCursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCursComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListaCursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
