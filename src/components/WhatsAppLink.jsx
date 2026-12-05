import { MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '../context/useLanguage.js'

const businessWhatsAppNumber = '919449104231'

function WhatsAppLink({ message, label, ariaLabel, className = '' }) {
  const accessibleLabel = ariaLabel || label
  const classNames = ['whatsapp-link', className].filter(Boolean).join(' ')
  const href = `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      className={classNames}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleLabel}
    >
      <span className="whatsapp-icon" aria-hidden="true">
        <MessageCircle size={24} strokeWidth={2} />
        <Phone className="whatsapp-icon-phone" size={11} strokeWidth={2.5} />
      </span>
      {label && <span>{label}</span>}
    </a>
  )
}

export function FloatingWhatsAppButton() {
  const { t } = useLanguage()

  return (
    <WhatsAppLink
      className="whatsapp-floating"
      message={t('whatsappGeneralMessage')}
      label={t('whatsappEnquire')}
      ariaLabel={t('whatsappFloatingAriaLabel')}
    />
  )
}

export default WhatsAppLink
