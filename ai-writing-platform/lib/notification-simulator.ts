import { Notification } from './types';
import { generateNotification } from './mock-data-generators';

type Callback = (notification: Notification) => void;

let timerId: ReturnType<typeof setInterval> | null = null;
let callbacks: Callback[] = [];

export function subscribeToNotifications(callback: Callback): () => void {
  callbacks.push(callback);

  if (!timerId) {
    // Random interval between 15-45 seconds
    const getInterval = () => Math.floor(Math.random() * 30000) + 15000;
    const scheduleNext = () => {
      timerId = setTimeout(() => {
        const notification = generateNotification();
        callbacks.forEach((cb) => cb(notification));
        scheduleNext();
      }, getInterval());
    };
    scheduleNext();
  }

  return () => {
    callbacks = callbacks.filter((cb) => cb !== callback);
    if (callbacks.length === 0 && timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  };
}
