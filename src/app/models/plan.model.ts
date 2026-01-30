export interface Plan {
  name: string;

  dailyCharges: {
    network: number;
    admin: number;
    metering: number;
  };

  importRates: {
    offPeak: number;
    shoulder: number;
    peak: number;
    energyCharge: number;
    networkCharge: number;
    eaLevy: number;
  };

  exportRates: {
    offPeak: number;
    shoulder: number;
    peak: number;
  };

  co2SavingsKg: number;
  savedFlights: number;

  chartImage?:string;
  chartImageWD?: string;
  chartImageWE?: string;
}
