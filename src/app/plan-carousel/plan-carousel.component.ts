import { Component , ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Plan } from '../models/plan.model';

@Component({
  selector: 'app-plan-carousel',
  templateUrl: './plan-carousel.component.html',
  styleUrls: ['./plan-carousel.component.css'],
})
export class PlanCarouselComponent implements OnInit {
  plansData = {
    default: {
      name: 'ecoPLAN A',

      dailyCharges: {
        network: 0.699,
        admin: 0.7475,
        metering: 0.4025,
      },

      importRates: {
        offPeak: 0.092,
        shoulder: 0.161,
        peak: 0.299,
        energyCharge: 0.0083,
        networkCharge: 0.1047,
        eaLevy: 0.0018,
      },

      exportRates: {
        offPeak: 0.092,
        shoulder: 0.161,
        peak: 0.299,
      },

      co2SavingsKg: 1115,
      savedFlights: 24.2,
      chartImageWD: 'https://picsum.photos/600/400?random=1',
      chartImageWE: 'https://picsum.photos/600/400?random=2',
    },
    otherPlans: [
      {
        name: 'ecoPLAN B',

        dailyCharges: {
          network: 0.699,
          admin: 0.7475,
          metering: 0.4025,
        },

        importRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
          energyCharge: 0.0083,
          networkCharge: 0.1047,
          eaLevy: 0.0018,
        },

        exportRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
        },

        co2SavingsKg: 1115,
        savedFlights: 24.2,
        chartImageWD: 'https://picsum.photos/600/400?random=1',
        chartImageWE: 'https://picsum.photos/600/400?random=2',
      },

      {
        name: 'ecoPLAN C',

        dailyCharges: {
          network: 0.699,
          admin: 0.7475,
          metering: 0.4025,
        },

        importRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
          energyCharge: 0.0083,
          networkCharge: 0.1047,
          eaLevy: 0.0018,
        },

        exportRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
        },

        co2SavingsKg: 1115,
        savedFlights: 24.2,
        chartImageWD: 'https://picsum.photos/600/400?random=1',
        chartImageWE: 'https://picsum.photos/600/400?random=2',
      },

      {
        name: 'ecoPLAN D',

        dailyCharges: {
          network: 0.699,
          admin: 0.7475,
          metering: 0.4025,
        },

        importRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
          energyCharge: 0.0083,
          networkCharge: 0.1047,
          eaLevy: 0.0018,
        },

        exportRates: {
          offPeak: 0.092,
          shoulder: 0.161,
          peak: 0.299,
        },

        co2SavingsKg: 1115,
        savedFlights: 24.2,
        chartImageWD: 'https://picsum.photos/600/400?random=1',
        chartImageWE: 'https://picsum.photos/600/400?random=2',
      },
    ],
  };

  plans: Plan[] = [];

  @ViewChild('swiperEle', { static: true }) swiperEl!: ElementRef;
  @Output() slideChange = new EventEmitter<number>();

  activeIndex = 0;
  swiper!: any;

  ngOnInit(): void {
    this.plans = [this.plansData.default, ...this.plansData.otherPlans];

    const count = this.plans.length;
    this.activeIndex = count >= 3 ? 1 : 0;
  }

  ngAfterViewInit(): void {
    const el = this.swiperEl.nativeElement as any;
    const count = this.plans.length;

    const startIndex = count >= 3 ? 1 : 0;

    Object.assign(el, {
      slidesPerView: 'auto',
      centeredSlides: true,
      spaceBetween: -50,
      slideToClickedSlide: true,
      watchSlidesProgress: true,
      loop: false,
      allowTouchMove: count > 1,
      initialSlide: startIndex, // ✅ set here
    });

    el.initialize();
    this.swiper = el.swiper;

    this.swiper.on('slideChange', () => {
      this.activeIndex = this.swiper.realIndex;
      this.slideChange.emit(this.activeIndex);
    });
  }

  next(): void {
    if (this.activeIndex < this.plans.length - 1) {
      this.swiper.slideNext();
    }
  }

  prev(): void {
    if (this.activeIndex > 0) {
      this.swiper.slidePrev();
    }
  }

  isActive(i: number): boolean {
    return i === this.activeIndex;
  }

  isSide(i: number): boolean {
    const count = this.plans.length;
    if (count === 1) return false;
    if (count === 2) {
      return i !== this.activeIndex;
    }
    return Math.abs(i - this.activeIndex) === 1;
  }
}
