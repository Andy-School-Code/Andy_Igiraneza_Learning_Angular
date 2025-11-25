import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appShowDetailsOnHover]',
  standalone: true
})
export class ShowDetailsOnHoverDirective {

  @Input() appShowDetailsOnHover = '';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onEnter() {
    this.el.nativeElement.title = this.appShowDetailsOnHover;
  }

  @HostListener('mouseleave') onLeave() {
    this.el.nativeElement.title = '';
  }
}

export class ShowDetailsOnHover {
}
