import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-swiper-wrapper',
  templateUrl: './swiper-wrapper.component.html',
  styleUrls: ['./swiper-wrapper.component.css']
})
export class SwiperWrapperComponent implements AfterViewInit {

  @ViewChild('swiperEl', { static: true }) swiperEl!: ElementRef;

  @Input() slidesPerView = 1;
  @Output() slideChange = new EventEmitter<number>();

  private swiper: any;

  ngAfterViewInit(): void {
    this.swiper = this.swiperEl.nativeElement;

    Object.assign(this.swiper, {
      slidesPerView: this.slidesPerView,
      centeredSlides: true,
      spaceBetween: 2
    });

    this.swiper.addEventListener('slidechange', () => {
      this.slideChange.emit(this.swiper.activeIndex);
    });

    this.swiper.initialize();
  }

  next() {
    this.swiper.slideNext();
  }

  prev() {
    this.swiper.slidePrev();
  }
}
