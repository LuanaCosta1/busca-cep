import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appTypewriter]'
})
export class TypewriterDirective implements OnChanges {
  @Input('appTypewriter') text: string = '';
  @Input() typeSpeed: number = 100;

  private timeout: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if ('text' in changes) {
      this.startTyping();
    }
  }

  startTyping() {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    this.renderer.setProperty(this.el.nativeElement, 'textContent', '');
    this.typeChar(0);
  }

  typeChar(index: number) {
    if (!this.text) return;
    if (index <= this.text.length) {
      this.renderer.setProperty(this.el.nativeElement, 'textContent', this.text.slice(0, index));
      if (index < this.text.length) {
        this.timeout = setTimeout(() => this.typeChar(index + 1), this.typeSpeed);
      }
    }
  }
}