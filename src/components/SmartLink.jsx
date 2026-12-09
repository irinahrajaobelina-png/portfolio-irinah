import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function SmartLink({ to, children, onClick, ...props }) {
  const location = useLocation()
  const navigate = useNavigate()
  const path = to.split('#')[0] || '/'
  const hash = to.includes('#') ? to.split('#')[1] : null

  const handleClick = (event) => {
    onClick?.(event)

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (!hash) return

    if (location.pathname === path) {
      event.preventDefault()
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', `${path}#${hash}`)
    } else if (path === '/') {
      event.preventDefault()
      navigate(`/#${hash}`)
    }
  }

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  )
}
