import { habeebLinks } from '../../data/habeeb'
import { BrandButton } from '../shared/BrandButton'
import { ReframePhoto } from '../shared/ReframePhoto'
import styles from './HabeebSections.module.css'

const mediaPhotos = habeebLinks.find((link) => link.label === 'Media Photos')
const halfWidth = '(max-width: 760px) calc(100vw - 48px), 45vw'
const quarterWidth = '(max-width: 760px) calc(50vw - 32px), 22vw'

export function PhotosSection() {
  return (
    <section id="photos">
      <div className={`wrap ${styles.photosIntro}`}>
        <h2 className="title-l">Photos</h2>
        {mediaPhotos ? (
          <BrandButton variant="secondary" href={mediaPhotos.href} target="_blank" rel="noreferrer">
            {mediaPhotos.label}
          </BrandButton>
        ) : null}
      </div>
      <ReframePhoto
        src="/images/street-portrait.webp"
        srcSet="/images/street-portrait-800.webp 800w, /images/street-portrait.webp 2400w"
        sizes="max(100vw, 139vh)"
        width={2400}
        height={1731}
        alt="NY Vice crowd seen from behind a booth"
      />
      <div className={`wrap ${styles.photoGrid}`}>
        <img
          className={styles.boothPhoto}
          src="/images/booth.webp"
          srcSet="/images/booth-800.webp 800w, /images/booth.webp 1600w"
          sizes={halfWidth}
          width={1600}
          height={2400}
          alt="Habeeb DJing at Sunset Sessions surrounded by a crowd"
          loading="lazy"
        />
        <img
          className={styles.roomPhoto}
          src="/images/city-portrait-800.webp"
          width={800}
          height={534}
          alt="FO room and crowd seen from the booth"
          loading="lazy"
        />
        <img
          src="/images/habeeb-portrait-new.webp"
          srcSet="/images/habeeb-portrait-new-800.webp 800w, /images/habeeb-portrait-new.webp 1067w"
          sizes={quarterWidth}
          width={1067}
          height={1600}
          alt="Studio portrait of Habeeb in a black shirt, one hand at his chin"
          loading="lazy"
        />
        <img
          src="/images/duo.webp"
          srcSet="/images/duo-800.webp 800w, /images/duo.webp 1599w"
          sizes={quarterWidth}
          width={1599}
          height={2400}
          alt="Habeeb among a crowd celebrating in a club"
          loading="lazy"
        />
      </div>
    </section>
  )
}
