import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'
import templeArchitectureImage from '../assets/images/temple-architecture.webp'

function About() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">{t('aboutOurStory')}</p>
          <h1>{t('aboutHeroTitle')}<br /><em>{t('aboutHeroTitleEm')}</em></h1>
          <p>{t('aboutHeroDescription')}</p>
        </div>
      </section>
      <section className="about-story section-wrap">
        <div className="story-image-frame">
          <img className="story-photo" src={templeArchitectureImage} alt={t('aboutImageAlt')} />
        </div>
        <div className="story-copy">
          <p className="eyebrow eyebrow-dark">{t('aboutBusinessEyebrow')}</p>
          <h2>{t('aboutExperienceTitle')}<br /><em>{t('byDevotion')}</em></h2>
          <p>{t('aboutDescriptionOne')}</p>
          <p>{t('aboutDescriptionTwo')}</p>
          <div className="location-note"><MapPin size={17} /><span>{t('kalmanjaBelthangady')}<br />{t('karnatakaIndia')}</span></div>
          <Link className="text-link" to="/services">{t('seeHowWeCanHelp')} <ArrowRight size={16} /></Link>
        </div>
      </section>
      <section className="values-strip">
        <div><span>01</span><h3>{t('experience')}</h3><p>{t('experienceValue')}</p></div>
        <div><span>02</span><h3>{t('care')}</h3><p>{t('careValue')}</p></div>
        <div><span>03</span><h3>{t('reach')}</h3><p>{t('reachValue')}</p></div>
      </section>
    </>
  )
}

export default About
