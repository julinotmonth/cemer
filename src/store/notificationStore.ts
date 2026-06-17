import { create } from 'zustand'
import { Notification } from '@/types'
import { MOCK_NOTIFICATIONS } from '@/lib/data'

interface NotificationState {
  notifications: Notification[]
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (n: Omit<Notification, 'id'>) => void
}

export const useNotificationStore = create<NotificationState>()((set) => ({
  notifications: MOCK_NOTIFICATIONS,
  markAsRead: (id: string) => {
    set(state => ({
      notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    }))
  },
  markAllAsRead: () => {
    set(state => ({
      notifications: state.notifications.map(n => ({ ...n, read: true })),
    }))
  },
  addNotification: (notif) => {
    const newNotif: Notification = { ...notif, id: Date.now().toString() }
    set(state => ({ notifications: [newNotif, ...state.notifications] }))
  },
}))
