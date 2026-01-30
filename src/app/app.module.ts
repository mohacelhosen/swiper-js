import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SwiperWrapperComponent } from './swiper-wrapper/swiper-wrapper.component';
import { PlanCardComponent } from './plan-card/plan-card.component';
import { PlanCarouselComponent } from './plan-carousel/plan-carousel.component';
import { OverlayModule } from '@angular/cdk/overlay';
import { PlanCardDomInjectionComponent } from './plan-card-dom-injection/plan-card-dom-injection.component';


@NgModule({
  declarations: [
    AppComponent,
    SwiperWrapperComponent,
    PlanCardComponent,
    PlanCarouselComponent,
    PlanCardDomInjectionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    OverlayModule
  ],
  providers: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
