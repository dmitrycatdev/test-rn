import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Catalog: undefined;
  Cart: undefined;
  Confirm: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
