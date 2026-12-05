import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.js'
import templeRoofingImage from '../assets/images/temple-roofing.jpg'
import dwajasthambhaImage from '../assets/images/dwajasthambha.jpg'
import templeArchitectureImage from '../assets/images/temple-architecture.webp'
import templeProjectImage from '../assets/images/temple-project.jpg'

const items = [
  ['01', 'templeRoofing', 'copperRoofing', templeRoofingImage, 'roofingImageAlt', '1000 / 623'],
  ['02', 'templeFlagstaff', 'dwajasthambhaWorks', dwajasthambhaImage, 'dwajasthambhaImageAlt', '3 / 2'],
  ['03', 'templeArchitecture', 'templeArchitecture', templeArchitectureImage, 'architectureImageAlt', '5 / 3'],
  ['04', 'templeWorks', 'templeWorks', templeProjectImage, 'templeProjectImageAlt', '1300 / 867'],
]

function Gallery() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">{t('gallery')}</p>
          <h1>{t('galleryHeroTitle')}<br /><em>{t('builtToBelong')}</em></h1>
          <p>{t('galleryHeroDescription')}</p>
        </div>
      </section>
      <section className="gallery-section section-wrap">
        <div className="gallery-intro">
          <p className="eyebrow eyebrow-dark">{t('ourWork')}</p>
          <p>{t('galleryIntro')}</p>
        </div>
        <div className="gallery-grid">
          {items.map(([number, titleKey, categoryKey, image, altKey, aspectRatio], index) => (
            <div className={`gallery-card gallery-card-${index + 1}`} key={number}>
              <div className="gallery-photo-frame" style={{ aspectRatio }}>
                <img className="gallery-photo" src={image} alt={t(altKey)} />
              </div>
              <div className="gallery-caption"><span>{t(categoryKey)}</span><h2>{t(titleKey)}</h2></div>
            </div>
          ))}
        </div>
      </section>
      <section className="gallery-note"><p>{t('lookingForService')}</p><Link className="text-link" to="/services">{t('exploreServices')} <span aria-hidden="true">→</span></Link></section>
    </>
  )
}

export default Gallery
