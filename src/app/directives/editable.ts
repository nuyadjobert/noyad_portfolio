import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[editable]',
  standalone: true,
})
export class EditableDirective implements OnInit {
  @Input() editable!: string;

  private pencil!: HTMLButtonElement;
  private wrapper!: HTMLElement;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const host = this.el.nativeElement as HTMLElement;

    // ── wrap host in a relative inline container
    this.wrapper = this.renderer.createElement('span') as HTMLElement;
    this.wrapper.style.cssText = `
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    `;
    host.parentNode!.insertBefore(this.wrapper, host);
    this.wrapper.appendChild(host);

    // ── make the host contenteditable
    host.contentEditable = 'true';
    host.spellcheck = false;
    host.style.cssText = `
      outline: none;
      cursor: text;
      border-radius: 4px 4px 0 0;
      border-bottom: 1px dashed rgba(124, 109, 250, 0.35);
      transition: background 0.2s, border-color 0.2s, padding 0.15s;
      padding: 2px 4px;
    `;

    // ── build pencil button
    this.pencil = this.renderer.createElement('button') as HTMLButtonElement;
    this.pencil.type = 'button';
    this.pencil.title = 'Edit';
    this.pencil.setAttribute('aria-label', 'Edit field');
    this.pencil.innerHTML = `
      <svg
        width="12" height="12"
        viewBox="0 0 16 16"
        fill="none"
        stroke="#a78bfa"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        style="display:block;"
      >
        <path d="M11 2.5l2.5 2.5-7.5 7.5L3 13l.5-3L11 2.5z"/>
        <path d="M9.5 4l2.5 2.5"/>
      </svg>
    `;
    this.pencil.style.cssText = `
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      border: 1px solid rgba(124, 109, 250, 0.3);
      background: rgba(124, 109, 250, 0.10);
      border-radius: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      padding: 0;
      transition: opacity 0.15s, background 0.15s, border-color 0.15s;
      vertical-align: middle;
    `;

    // clicking pencil focuses the editable field
    this.pencil.addEventListener('mousedown', (e: Event) => {
      e.preventDefault(); // prevent blur before focus
      host.focus();

      // move cursor to end of content
      const range = document.createRange();
      const sel = window.getSelection();
      range.selectNodeContents(host);
      range.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(range);
    });

    this.wrapper.appendChild(this.pencil);

    // ── hover: show / hide pencil
    this.wrapper.addEventListener('mouseenter', () => {
      this.pencil.style.opacity = '1';
    });
    this.wrapper.addEventListener('mouseleave', () => {
      if (document.activeElement !== host) {
        this.pencil.style.opacity = '0';
      }
    });

    // ── no localStorage: edits are session-only and reset on page reload
  }

  @HostListener('focus')
  onFocus() {
    const host = this.el.nativeElement as HTMLElement;
    host.style.background = 'rgba(124, 109, 250, 0.08)';
    host.style.borderBottomColor = '#7c6dfa';
    host.style.borderBottomStyle = 'solid';
    this.pencil.style.opacity = '1';
    this.pencil.style.background = 'rgba(124, 109, 250, 0.20)';
    this.pencil.style.borderColor = 'rgba(124, 109, 250, 0.5)';
  }

  @HostListener('blur')
  onBlur() {
    const host = this.el.nativeElement as HTMLElement;

    // no localStorage.setItem — edits are not persisted
    host.style.background = '';
    host.style.borderBottomColor = 'rgba(124, 109, 250, 0.35)';
    host.style.borderBottomStyle = 'dashed';

    this.pencil.style.opacity = '0';
    this.pencil.style.background = 'rgba(124, 109, 250, 0.10)';
    this.pencil.style.borderColor = 'rgba(124, 109, 250, 0.3)';
  }

  @HostListener('keydown.enter', ['$event'])
  onEnter(e: Event) {
    e.preventDefault();
    (this.el.nativeElement as HTMLElement).blur();
  }

  @HostListener('keydown.escape', ['$event'])
  onEscape(e: Event) {
    e.preventDefault();
    (this.el.nativeElement as HTMLElement).blur();
  }
}