import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { IconComponent } from './icon.component';

describe('IconComponent', () => {
  let component: IconComponent;
  let fixture: ComponentFixture<IconComponent>;

  const iconClasses = () =>
    (fixture.nativeElement as HTMLElement).querySelector('fa-icon')?.className;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontAwesomeModule],
      declarations: [IconComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IconComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('shows a cross in the info colour for "cross"', () => {
    component.iconName = 'cross';
    fixture.detectChanges();
    expect(iconClasses()).toContain('text-info');
  });

  it('shows a circle in the warning colour for "circle"', () => {
    component.iconName = 'circle';
    fixture.detectChanges();
    expect(iconClasses()).toContain('text-warning');
  });

  it('shows the plain pen icon for an empty cell', () => {
    component.iconName = 'empty';
    fixture.detectChanges();
    expect(iconClasses()).not.toContain('text-info');
    expect(iconClasses()).not.toContain('text-warning');
    expect(iconClasses()).toContain('icon');
  });

  it('shows the fallback text for an unknown icon name', () => {
    component.iconName = 'triangle';
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('fa-icon')).toBeNull();
    expect(el.textContent).toContain('Something Wrong!');
  });
});
