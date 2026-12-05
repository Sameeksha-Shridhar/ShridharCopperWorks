import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import dwajasthambhaImage from '../assets/images/dwajasthambha.jpg'

const services = [
  { number: '01', title: 'copperRoofing', description: 'copperRoofingDescription' },
  { number: '02', title: 'copperPlateFixing', description: 'copperPlateFixingDescription' },
  { number: '03', title: 'brassWork', description: 'brassWorkDescription' },
  { number: '04', title: 'brassPlateFixing', description: 'brassPlateFixingDescription' },
  { number: '05', title: 'dwajasthambhaWorks', description: 'dwajasthambhaWorksDescription' },
  { number: '06', title: 'sprayPainting', description: 'sprayPaintingDescription' },
  { number: '07', title: 'otherTempleWorks', description: 'otherTempleWorksDescription' },
]

function Services() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">{t('ourServices')}</p>
          <h1>{t('servicesHeroTitle')}<br /><em>{t('thoughtfulWork')}</em></h1>
          <p>{t('servicesHeroDescription')}</p>
        </div>
      </section>
      <section className="service-list-section section-wrap">
        <div className="service-intro">
          <p className="eyebrow eyebrow-dark">{t('craftExpertise')}</p>
          <p>{t('servicesIntro')}</p>
        </div>
        <div className="service-list">
          {services.map(({ number, title, description }) => (
            <article className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <div>
                <h2>{t(title)}</h2>
                <p>{t(description)}</p>
                {number === '05' && (
                  <div className="service-row-image-frame">
                    <img className="service-row-image" src={dwajasthambhaImage} alt={t('dwajasthambhaImageAlt')} />
                  </div>
                )}
                <WhatsAppLink
                  className="whatsapp-service-link"
                  message={t('whatsappServiceMessage').replace('{service}', t(title))}
                  label={t('whatsappEnquire')}
                  ariaLabel={`${t('whatsappEnquire')} - ${t(title)}`}
                />
              </div>
              <Check className="service-check" size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>
      <section className="services-cta">
        <p className="eyebrow">{t('haveProjectInMind')}</p>
        <h2>{t('letsTalkAbout')}<br /><em>{t('whatYouNeed')}</em></h2>
        <Link className="button button-gold" to="/contact">{t('contactUs')} <ArrowRight size={16} /></Link>
      </section>
    </>
  )
}

export default Services
