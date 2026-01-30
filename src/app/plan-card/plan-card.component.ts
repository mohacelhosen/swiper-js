import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Plan } from '../models/plan.model';

type OverlayType = 'none' | 'daily' | 'rates' | 'chart';

@Component({
  selector: 'app-plan-card',
  templateUrl: './plan-card.component.html',
  styleUrls: ['./plan-card.component.css']
})
export class PlanCardComponent implements OnChanges {

  @Input() plan!: Plan;
  @Input() active = false;

  selectedTab: 'weekday' | 'weekend' = 'weekend';
  openOverlay: OverlayType = 'none';
  

  ngOnChanges(changes: SimpleChanges): void {
    // 🔒 when plan changes OR card becomes inactive → close everything
    if (changes['active'] && !this.active) {
      this.closeOverlay();
    }
    if (changes['plan']) {
      this.closeOverlay();
    }
  }

  selectTab(tab: 'weekday' | 'weekend'): void {
    if (!this.active) return;
    this.selectedTab = tab;
  }

  toggle(type: OverlayType): void {
    if (!this.active) return;
    this.openOverlay = this.openOverlay === type ? 'none' : type;
  }

  closeOverlay(): void {
    this.openOverlay = 'none';
  }
}