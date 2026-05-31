'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode, useRef } from 'react';
import { Notification } from '@/lib/types';
import { subscribeToNotifications } from '@/lib/notification-simulator';

interface NotificationContextType {
  notifications: Notification[];
  dismissNotification: (id: string) => void;
  latestNotification: Notification | null;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  dismissNotification: () => {},
  latestNotification: null,
});

export function useNotifications() {
  return useContext(NotificationContext);
}

export default function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const unsub = subscribeToNotifications((notification) => {
      if (mountedRef.current) {
        setNotifications((prev) => {
          const next = [notification, ...prev].slice(0, 20);
          return next;
        });
      }
    });
    return () => { mountedRef.current = false; unsub(); };
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        dismissNotification,
        latestNotification: notifications[0] || null,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
