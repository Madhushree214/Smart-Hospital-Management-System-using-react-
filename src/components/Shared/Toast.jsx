import { useContext, useEffect } from 'react'
import { DataContext } from '../../context/DataContext'
import { CheckCircle2, Info, X } from 'lucide-react'

const ToastCenter = () => {
  const { toasts, dispatch } = useContext(DataContext)

  useEffect(() => {
    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        dispatch({ type: 'REMOVE_TOAST', payload: toast.id })
      }, 3500),
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [toasts, dispatch])

  if (!toasts.length) {
    return null
  }

  return (
    <div className="toast-wrapper">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-card ${toast.variant || 'success'}`}>
          <div className="toast-icon">
            {toast.variant === 'success' ? <CheckCircle2 size={18} /> : <Info size={18} />}
          </div>
          <div className="toast-body">
            <strong>{toast.title}</strong>
            <p>{toast.message}</p>
          </div>
          <button className="toast-close" type="button" onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastCenter
