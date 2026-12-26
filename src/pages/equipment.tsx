import Seo from '../components/Seo'
import Header from '../components/Header'
import Footer from '../components/Footer'
import EquipmentBrowse from '../components/EquipmentBrowse'
import EquipmentDetails from '../components/EquipmentDetails'
import CategoryStrip from '../components/CategoryStrip'
import MissingItemBox from '../components/MissingItemBox'
import { SITE_DELIVERY_PAGE_LINE, SITE_NAME } from '../config/site'

export default function Equipment() {
  return (
    <>
      <Seo
        title={`Current Equipment for Rent | ${SITE_NAME}`}
        description="Skid steer, boom, trench roller, and concrete tools for rent in Anaconda, MT. See day rates. Call Crown Rentals."
        path="/equipment/"
      />
      <Header />
      <main id="main">
        <section className="page-hero">
          <p className="kicker">Current lot</p>
          <h1>Equipment rental in Anaconda, MT</h1>
          <p>
            Pick a category, then the machine. Day rate, week rate, and deposit are on every card. There is no sales tax. Neal confirms the window
            before a deposit is taken.
          </p>
          <p>{SITE_DELIVERY_PAGE_LINE}</p>
          <CategoryStrip />
        </section>

        <div className="equipment-tabs">
          <EquipmentBrowse headingId="equipment-heading" />
        </div>

        <EquipmentDetails hideDelivery />
        <MissingItemBox />
      </main>
      <Footer />
    </>
  )
}
