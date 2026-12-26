import { habeebLinks } from '../../data/habeeb'
import { BrandButton } from '../shared/BrandButton'
import styles from './HabeebSections.module.css'

const mediaPhotos = habeebLinks.find((link) => link.label === 'Media Photos')

export function PhotosSection() {
  return (
    <section id="photos" className={styles.photos}>
      <div className={styles.photosIntro}>
        <h2 className={styles.photosTitle} data-arrive="rise">Photos</h2>
        {mediaPhotos ? (
          <BrandButton variant="secondary" href={mediaPhotos.href} target="_blank" rel="noreferrer">
            {mediaPhotos.label}
          </BrandButton>
        ) : null}
      </div>
      <div className={styles.roomPhoto} data-drift>
        <div data-arrive="open">
          <img
            src="/images/city-portrait-2400.webp"
            srcSet="/images/city-portrait-800.webp 800w, /images/city-portrait-2400.webp 2400w"
            sizes="(max-width: 760px) 100vw, 72vw"
            width={2400}
            height={1600}
            alt="FO room and crowd seen from the booth"
            loading="lazy"
          />
        </div>
      </div>
      <div className={styles.studioPhoto} data-drift>
        <div data-arrive="open">
          <img
            src="/images/habeeb-portrait-new.webp"
            srcSet="/images/habeeb-portrait-new-800.webp 800w, /images/habeeb-portrait-new.webp 1067w"
            sizes="(max-width: 760px) 66vw, 42vw"
            width={1067}
            height={1600}
            alt="Studio portrait of Habeeb in a black shirt, one hand at his chin"
            loading="lazy"
          />
        </div>
      </div>
      <div className={styles.clubPhoto} data-drift>
        <div data-arrive="open">
          <img
            src="/images/duo.webp"
            srcSet="/images/duo-800.webp 800w, /images/duo.webp 1599w"
            sizes="(max-width: 760px) 66vw, 44vw"
            width={1599}
            height={2400}
            alt="Habeeb among a crowd celebrating in a club"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
