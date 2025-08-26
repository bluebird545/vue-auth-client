import { ref } from "vue";
import { toast, type ToastOptions } from "vue3-toastify";

interface NotificationToast extends ToastOptions {
  message?: any
  id?: string
}

const toasts = ref<NotificationToast[]>([]);

const fireToast = (notification: NotificationToast) => {
  toast(notification.message, {
    ...notification
  })
}

export function useToasts() {
  return {
    toasts,
    success: (notification: NotificationToast) => fireToast({ ...notification, type: toast.TYPE.SUCCESS}),
    error: (notification: NotificationToast) => fireToast({ ...notification, type: toast.TYPE.ERROR })
  }
}