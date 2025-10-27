import { toast } from 'react-hot-toast'

export const notify = {
  success: (msg, opts) => toast.success(msg, opts),
  error: (msg, opts) => toast.error(msg, opts),
  info: (msg, opts) => toast(msg, { icon: 'ℹ️', ...opts }),
  loading: (msg, opts) => toast.loading(msg, opts),
  promise: (promise, { loading = 'Cargando…', success = 'Hecho', error = 'Error' } = {}) =>
    toast.promise(promise, { loading, success, error }),
  dismiss: (id) => toast.dismiss(id),
}

export { toast }
