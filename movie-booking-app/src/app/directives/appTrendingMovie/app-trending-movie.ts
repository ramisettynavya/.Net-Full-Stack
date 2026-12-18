
import { Directive, ElementRef, Renderer2, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie {

  @Input() appTrendingMovie: number = 0;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    if (this.appTrendingMovie >= 8.5) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '3px solid gold');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 10px gold');
    }
    else {
      this.renderer.removeStyle(this.el.nativeElement, 'border');
      this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
    }
  }
}
