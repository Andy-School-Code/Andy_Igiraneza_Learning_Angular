import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlightOnFocus]',
  standalone: true
})
export class HighlightOnFocusDirective {

  @Input() appHighlightOnFocus: string = 'lightyellow';

  constructor(private el: ElementRef) {}

  @HostListener('focus') onFocus() {
    this.el.nativeElement.style.backgroundColor = this.appHighlightOnFocus;
  }

  @HostListener('blur') onBlur() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

