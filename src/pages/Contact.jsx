import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/useLanguage.js'
import templeProjectImage from '../assets/images/temple-project.jpg'

function Contact() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">{t('contact')}</p>
          <h1>{t('contactHeroTitle')}<br /><em>{t('conversation')}</em></h1>
          <p>{t('contactHeroDescription')}</p>
        </div>
      </section>
      <section className="contact-section section-wrap">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-dark">{t('hereToHelp')}</p>
          <h2>{t('tellUsAbout')}<br /><em>{t('yourProject')}</em></h2>
          <p>{t('contactDescription')}</p>
          <div className="contact-details">
            <div><MapPin size={20} /><span><strong>{t('visit')}</strong>{t('kalmanjaBelthangady')}<br />{t('karnatakaIndia')}</span></div>
            <div><Phone size={20} /><span><strong>{t('call')}</strong>{t('phoneDetailsPending')}</span></div>
            <div><Mail size={20} /><span><strong>{t('email')}</strong>{t('emailDetailsPending')}</span></div>
          </div>
        </div>
        <div className="contact-art">
          <img className="contact-photo" src={templeProjectImage} alt={t('contactImageAlt')} />
          <span className="contact-art-ring" />
          <span className="contact-art-copy">{t('templeCraftAcrossIndia')}</span>
          <span className="contact-art-note">{t('shridharUjireKarnataka')}</span>
        </div>
      </section>
    </>
  )
}

export default Contact
