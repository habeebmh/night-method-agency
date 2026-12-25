import styles from './HomeSections.module.css'

export function BookingsSection() {
  return (
    <section id="bookings" className={`on-paper ${styles.bookings}`}>
      <div className={`wrap ${styles.bookingsGrid}`}>
        <h2 className="title-l">Bookings.</h2>
        <p className="lede">Club nights and festivals. Send the date, the city, the venue and the set time. We reply with availability and terms.</p>
      </div>
    </section>
  )
}
