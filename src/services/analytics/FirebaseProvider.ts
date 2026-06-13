import { AnalyticsEvent } from '../../models/types';
import { AnalyticsProvider } from './types';

export class FirebaseProvider implements AnalyticsProvider {
  readonly name = 'firebase';

  async logEvent(event: AnalyticsEvent): Promise<void> {
    // import analytics from '@react-native-firebase/analytics';
    // await analytics().logEvent(event.type, {
    //   total: event.total,
    //   item_count: event.items.length,
    //   options: event.options.join(','),
    // });
    void event;
  }
}
