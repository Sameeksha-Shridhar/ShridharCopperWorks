import { ArrowDown, ArrowRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import templeRoofingImage from '../assets/images/temple-roofing.jpg'

const highlights = [
  ['01', 'copperRoofing', 'traditionalCopperRoofing'],
  ['02', 'brassWork', 'consideredBrassCraft'],
  ['03', 'dwajasthambhaWorks', 'templeFlagstaffWork'],
]

function Home() {
  const { t } = useLanguage()

  return (
    <>
      <section className="home-hero">
        <div className="hero-ornament hero-ornament-one" aria-hidden="true" />
        <div className="hero-ornament hero-ornament-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span /> {t('homeHeroKicker')}</p>
          <h1>{t('homeHeroTitle')}<br /><em>{t('homeHeroTitleEm')}</em></h1>
          <p className="hero-description">{t('homeHeroDescription')}</p>
          <div className="hero-actions">
            <Link className="button button-gold" to="/services">{t('exploreServices')} <ArrowRight size={16} /></Link>
            <Link className="text-link text-link-light" to="/about">{t('ourStory')} <MoveUpRight size={15} /></Link>
            <WhatsAppLink
              className="button button-outline whatsapp-home-link"
              message={t('whatsappGeneralMessage')}
              label={t('whatsappEnquire')}
              ariaLabel={t('whatsappHomeAriaLabel')}
            />
          </div>
          <div className="hero-meta">
            <span><strong>25+</strong> {t('yearsExperience')}</span>
            <i aria-hidden="true" />
            <span>{t('kalmanjaKarnataka')}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-frame">
            <img className="hero-photo" src={templeRoofingImage} alt={t('homeHeroImageAlt')} />
          </div>
          <span className="visual-caption">{t('craftedWithReverence')}</span>
        </div>
        <a className="scroll-cue" href="#craft"><ArrowDown size={16} /> {t('discoverCraft')}</a>
      </section>

      <section className="intro-section section-wrap" id="craft">
        <div className="section-heading">
          <p className="eyebrow eyebrow-dark">{t('homeIntroEyebrow')}</p>
          <h2>{t('homeIntroTitle')}<br /><em>{t('homeIntroTitleEm')}</em></h2>
        </div>
        <div className="intro-copy">
          <p>{t('homeIntroDescription')}</p>
          <Link className="text-link" to="/about">{t('discoverOurStory')} <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="services-preview">
        <div className="section-wrap">
          <div className="section-topline">
            <div><p className="eyebrow eyebrow-dark">{t('whatWeDo')}</p><h2>{t('ourSpecialities')}</h2></div>
            <Link className="text-link" to="/services">{t('allServices')} <ArrowRight size={16} /></Link>
          </div>
          <div className="highlight-grid">
            {highlights.map(([number, titleKey, descriptionKey]) => (
              <Link className="highlight-card" to="/services" key={number}>
                <span className="card-number">{number}</span>
                <span className="card-arrow"><ArrowRight size={17} /></span>
                <h3>{t(titleKey)}</h3>
                <p>{t(descriptionKey)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-pattern" aria-hidden="true" />
        <div className="cta-content">
          <p className="eyebrow">{t('acrossIndiaBasedKalmanja')}</p>
          <h2>{t('discussTempleProject')}<br /><em>{t('templeProject')}</em></h2>
          <Link className="button button-outline" to="/contact">{t('getInTouch')} <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}

export default Home
