import { configurePersistence } from './src/services/storage';

// MMKV под jest автоматически использует in-memory мок (см. react-native-mmkv).
// Подключаем его как бэкенд персистентности, чтобы сторы работали в тестах.
configurePersistence();
