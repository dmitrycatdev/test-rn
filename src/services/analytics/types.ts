import { AnalyticsEvent } from '../../models/types';

export interface AnalyticsProvider {

  readonly name: string;

  logEvent(event: AnalyticsEvent): Promise<void>;
}
