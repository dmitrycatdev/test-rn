import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Catalog: undefined;
  Cart: undefined;
  Confirm: undefined;
  Settings: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
