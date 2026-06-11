import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Catalog: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
