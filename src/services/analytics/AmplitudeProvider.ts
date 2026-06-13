import { AnalyticsEvent } from '../../models/types';
import { AnalyticsProvider } from './types';

export class AmplitudeProvider implements AnalyticsProvider {
  readonly name = 'amplitude';

  async logEvent(event: AnalyticsEvent): Promise<void> {
    // import { track } from '@amplitude/analytics-react-native';
    // track(event.type, {
    //   total: event.total,
    //   itemCount: event.items.length,
    //   options: event.options,
    // });
    void event;
  }
}
