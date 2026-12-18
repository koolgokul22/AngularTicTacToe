import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastrService } from 'ngx-toastr';

import { AppComponent } from './app.component';

describe('AppComponent (game rules)', () => {
  let app: AppComponent;
  let toastr: jasmine.SpyObj<ToastrService>;

  const play = (...cells: number[]) => cells.forEach((c) => app.handleClick(c));

  beforeEach(async () => {
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', [
      'warning',
      'success',
    ]);

    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [{ provide: ToastrService, useValue: toastr }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    app = TestBed.createComponent(AppComponent).componentInstance;
  });

  it('starts with an empty board', () => {
    expect(app.itemArray).toEqual(new Array(9).fill('empty'));
    expect(app.winMessage).toBe('');
    expect(app.isDraw).toBeFalse();
  });

  it('alternates circle and cross, starting with circle', () => {
    play(0, 1);
    expect(app.itemArray[0]).toBe('circle');
    expect(app.itemArray[1]).toBe('cross');
  });

  it('ignores a click on a filled cell and does not count it', () => {
    play(4, 4);

    expect(app.itemArray[4]).toBe('circle');
    expect(app.countClicks).toBe(1);
    expect(app.isCross).toBeTrue();
    expect(toastr.warning).toHaveBeenCalledWith('Already filled');
  });

  it('detects a win on a row', () => {
    // circle: 0, 1, 2   cross: 3, 4
    play(0, 3, 1, 4, 2);
    expect(app.winMessage).toBe('circle has won!');
  });

  it('detects a win on a column', () => {
    // circle: 0, 1, 4   cross: 2, 5, 8
    play(0, 2, 1, 5, 4, 8);
    expect(app.winMessage).toBe('cross has won!');
  });

  it('detects a win on each diagonal', () => {
    play(0, 1, 4, 2, 8);
    expect(app.winMessage).toBe('circle has won!');

    app.reloadGame();
    play(0, 2, 1, 4, 3, 6);
    expect(app.winMessage).toBe('cross has won!');
  });

  it('calls a draw only after nine moves with no winner', () => {
    // circle: 0 2 3 7 8   cross: 1 4 5 6
    play(0, 1, 2, 4, 3, 5, 7, 6);
    expect(app.isDraw).toBeFalse();

    play(8);
    expect(app.winMessage).toBe('');
    expect(app.isDraw).toBeTrue();
  });

  it('treats a win on the ninth move as a win, not a draw', () => {
    // circle: 0 1 5 3, then 6 completes the first column on move nine
    play(0, 2, 1, 4, 5, 7, 3, 8, 6);
    expect(app.winMessage).toBe('circle has won!');
    expect(app.isDraw).toBeFalse();
  });

  it('stops the board changing once someone has won', () => {
    play(0, 3, 1, 4, 2);
    const board = [...app.itemArray];

    app.handleClick(8);

    expect(app.itemArray).toEqual(board);
    expect(toastr.success).toHaveBeenCalledWith('circle has won!');
  });

  it('resets everything on reload', () => {
    play(0, 3, 1, 4, 2);
    app.reloadGame();

    expect(app.itemArray).toEqual(new Array(9).fill('empty'));
    expect(app.winMessage).toBe('');
    expect(app.countClicks).toBe(0);
    expect(app.isCross).toBeFalse();
    expect(app.isDraw).toBeFalse();
  });
});

describe('AppComponent (screen)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [
        {
          provide: ToastrService,
          useValue: jasmine.createSpyObj('ToastrService', ['warning', 'success']),
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('draws nine cells and shows the reload button after a win', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.card-box').length).toBe(9);
    expect(el.querySelector('button')).toBeNull();

    [0, 3, 1, 4, 2].forEach((c) => fixture.componentInstance.handleClick(c));
    fixture.detectChanges();

    expect(el.textContent).toContain('circle has won!');
    expect(el.querySelector('button')?.textContent).toContain('Reload Game');
  });
});
