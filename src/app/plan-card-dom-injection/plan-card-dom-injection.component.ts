import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  OnDestroy,
  TemplateRef,
  ViewChild,
  OnInit
} from '@angular/core';

import { Plan } from '../models/plan.model';

type OverlayType = 'daily' | 'rates' | 'chart' | null;

@Component({
  selector: 'app-plan-card-dom-injection',
  templateUrl: './plan-card-dom-injection.component.html',
  styleUrls: ['./plan-card-dom-injection.component.css'],
})
export class PlanCardDomInjectionComponent implements OnChanges, OnDestroy,OnInit {

  @Input() plan!: Plan;
  @Input() active = false;
  selectedTab: 'weekday' | 'weekend' = 'weekend';
  @ViewChild('overlayTpl') overlayTpl!: TemplateRef<any>;

  ngOnInit(): void {
    this.plan.chartImage = this.plan.chartImageWD
  }

  overlayType: OverlayType = null;

  selectTab(tab: 'weekday' | 'weekend'): void {
    if (!this.active) return;
    this.selectedTab = tab;
    if (tab === 'weekday') {
      this.plan.chartImage = this.plan.chartImageWD;
    } else {
      this.plan.chartImage = this.plan.chartImageWE;
    }
  }

  private backdropEl?: HTMLElement;
  private overlayEl?: HTMLElement;

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['active'] && !this.active) || changes['plan']) {
      this.closeOverlay();
    }
  }

  openOverlay(type: OverlayType): void {
    if (!this.active) return;

    this.closeOverlay();
    this.overlayType = type;

    // BACKDROP
    this.backdropEl = document.createElement('div');
    this.backdropEl.className = 'plan-body-backdrop';
    this.backdropEl.addEventListener('click', () => this.closeOverlay());

    // OVERLAY CARD
    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'plan-body-overlay';
    this.overlayEl.addEventListener('click', (e) => e.stopPropagation());

    this.overlayEl.innerHTML = this.renderContent(type);

    this.backdropEl.appendChild(this.overlayEl);
    document.body.appendChild(this.backdropEl);

    document.body.style.overflow = 'hidden';
  }

  closeOverlay(): void {
    this.overlayType = null;

    if (this.backdropEl) {
      document.body.removeChild(this.backdropEl);
      this.backdropEl = undefined;
      this.overlayEl = undefined;
      document.body.style.overflow = '';
    }
  }

  ngOnDestroy(): void {
    this.closeOverlay();
  }

  onSelectPlan(plan: any) {
    console.log(plan);
  }

  private renderContent(type: OverlayType): string {
    switch (type) {
      case 'daily':
        return `
          <h3>Daily charges</h3>
          <div>Network: ${this.plan.dailyCharges.network}</div>
          <div>Admin: ${this.plan.dailyCharges.admin}</div>
          <div>Metering: ${this.plan.dailyCharges.metering}</div>
        `;

      case 'rates':
        return `
          <h3>Time of use rates</h3>
          <h4>Import</h4>
          <div>Off Peak: ${this.plan.importRates.offPeak}</div>
          <div>Shoulder: ${this.plan.importRates.shoulder}</div>
          <div>Peak: ${this.plan.importRates.peak}</div>

          <h4>Export</h4>
          <div>Off Peak: ${this.plan.exportRates.offPeak}</div>
          <div>Shoulder: ${this.plan.exportRates.shoulder}</div>
          <div>Peak: ${this.plan.exportRates.peak}</div>
        `;

      case 'chart':
        return `
          <h3>Usage chart</h3>
          <img src="${this.plan.chartImage}" style="width:100%;max-height:50vh;object-fit:contain;" />
        `;

      default:
        return '';
    }
  }
}