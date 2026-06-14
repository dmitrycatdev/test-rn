import { makeAutoObservable } from 'mobx';
import { makePersistable } from 'mobx-persist-store';

export class SettingsStore {
  simulateOrderErrors = true;
  simulateAnalyticsErrors = true;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    makePersistable(this, {
      name: 'SettingsStore',
      properties: ['simulateOrderErrors', 'simulateAnalyticsErrors'],
    });
  }

  setOrderErrors(enabled: boolean): void {
    this.simulateOrderErrors = enabled;
  }

  setAnalyticsErrors(enabled: boolean): void {
    this.simulateAnalyticsErrors = enabled;
  }
}
