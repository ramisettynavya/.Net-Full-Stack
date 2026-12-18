import { Directive,ElementRef,Renderer2,HostListener } from '@angular/core';

@Directive({
  selector: '[appAppMovieHighlight]',
})
export class AppMovieHighlight {
    constructor(private el:ElementRef, private render:Renderer2){}
  @HostListener('mouseenter')
  onMouseEnter(){
    this.render.setStyle(this.el.nativeElement,"background-color","yellow")
    this.render.setStyle(this.el.nativeElement,"color","red")
  }
  @HostListener('mouseleave')
  onMouseLeave(){
    this.render.setStyle(this.el.nativeElement,"background-color","transparent")
    this.render.setStyle(this.el.nativeElement,"color","blue")
  }
}
