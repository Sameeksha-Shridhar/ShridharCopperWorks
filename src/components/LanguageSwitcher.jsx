import { Languages } from 'lucide-react'
import { useLanguage } from '../context/useLanguage.js'

function LanguageSwitcher() {
  const { language, toggleLanguage, t } = useLanguage()

  return (
    <button
      className="language-switcher"
      type="button"
      onClick={toggleLanguage}
      aria-label={t('switchLanguage')}
      title={t('switchLanguage')}
    >
      <Languages size={16} aria-hidden="true" />
      <span>{language === 'en' ? 'ಕನ್ನಡ' : 'ಇಂಗ್ಲಿಷ್'}</span>
    </button>
  )
}

export default LanguageSwitcher
