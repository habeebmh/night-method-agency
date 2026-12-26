import styles from './HomeSections.module.css'

export function BookingsSection() {
  return (
    <section id="bookings" className={`on-paper ${styles.bookings}`}>
      <h2 className={styles.bookingsTitle}>Bookings.</h2>
      <div className={styles.room}>
        <img
          src="/images/city-portrait-2400.webp"
          width={2400}
          height={1600}
          srcSet="/images/city-portrait-800.webp 800w, /images/city-portrait-2400.webp 2400w"
          sizes="(max-width: 760px) 170vw, 75vw"
          alt="A packed room around a DJ booth, with disco balls overhead and plants on both sides"
          loading="lazy"
        />
      </div>
      <div className={styles.bookingsText}>
        <p className={styles.bookingsLead}>Clubs, rooftops, festivals and private rooms.</p>
        <p className="lede">
          Tell us the date, the city, the room and the hour you have in mind. We'll tell you
          straight whether it fits.
        </p>
      </div>
    </section>
  )
}
