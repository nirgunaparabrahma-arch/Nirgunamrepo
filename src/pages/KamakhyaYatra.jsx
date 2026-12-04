import { useEffect, useState } from 'react';
import PanchaBhuta from './PanchaBhuta';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { kamakhyaCmsDefaults } from '../data/cmsDefaults';

export default function KamakhyaYatra() {
  const [content, setContent] = useState(kamakhyaCmsDefaults);

  useEffect(() => {
    getDoc(doc(db, 'siteSettings', 'kamakhya'))
      .then((snapshot) => {
        if (snapshot.exists()) setContent((current) => ({ ...current, ...snapshot.data() }));
      })
      .catch((error) => console.error('Unable to load Kamakhya CMS content:', error));
  }, []);

  return (
    <PanchaBhuta
      coverImage={content.coverImage}
      mobileCoverImage={content.mobileCoverImage}
      coverAlt="Kamakhya Temple Sacred Yatra"
      breadcrumbImage={content.breadcrumbImage}
      breadcrumbTitle="Kamakhya Yatra"
      heroTitle={content.heroTitle}
      heroDescription={content.heroDescription}
      overviewTitle={content.overviewTitle}
      overviewDescription={content.overviewDescription}
      overviewCards={[
        { icon: 'calendar_month', label: 'Duration', value: content.duration },
        { icon: 'flight_takeoff', label: 'Arrival Place', value: content.arrivalPlace },
        { icon: 'calendar_today', label: 'Yatra Region', value: content.region }
      ]}
      overviewRoute={content.route.split(',').map((place) => place.trim()).filter(Boolean)}
      registrationDate={content.yatraDate}
      showOverviewExtras={false}
      highlightFourthLabel="Spiritual Activities"
      registrationDestination="Kamakhya"
      registrationLabel="Kamakhya Yatra"
      mobileHeroTextPosition
      clothingTempleLabel="sacred temples"
      finalCtaText="Join the Kamakhya Yatra and Visit the Sacred Temple of Maa Kamakhya, Experience Her Divine Blessings and Explore the Rich Spiritual Traditions of Assam."
      customInclusions={[
        'VVIP Darshan',
        '3* Accomodation on dual sharing basis',
        'AC Luxury Vehicle for sightseeing',
        'Care taker and Guide',
        'Airport pick-up and drop',
      ]}
      customExclusions={[
        'Flight/Train',
        'Medical care or emergency evacuation if required.',
        'Additional hotel accommodations',
        'Expenses for an early return from the Yatra due to personal reasons.',
        'Expenses for extra days stay',
      ]}
      customItinerary={[
        {
          day: 'DAY 1',
          title: 'Kamakhya Darshan',
          items: [
            'Kamakhya Darshan',
            'Dasha Mahavidya Temples',
            'Gupta Kamakhya Temple',
          ],
        },
        {
          day: 'DAY 2',
          title: 'Guwahati Sight Seeing',
          items: [
            'Umananda Bhairava',
            'Navagraha',
            'Ugra Tara',
            'BhimaShankar',
            'TTD Balaji',
            'Vasista and other sacred places',
          ],
        },
      ]}
    />
  );
}
