
export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const randomInt = (min: number, max: number): number =>
  Math.floor(min + Math.random() * (max - min + 1));

export const randomDelay = ([min, max]: [number, number]): Promise<void> =>
  delay(randomInt(min, max));
