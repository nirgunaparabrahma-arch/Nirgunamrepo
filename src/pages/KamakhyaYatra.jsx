import PanchaBhuta from './PanchaBhuta';

export default function KamakhyaYatra() {
  return (
    <PanchaBhuta
      coverImage="/kamakhya-cover.png"
      mobileCoverImage="/kamakhya-mobile.png"
      coverAlt="Kamakhya Temple Sacred Yatra"
      breadcrumbImage="/kamakhya-cover.png"
      breadcrumbTitle="Kamakhya Yatra"
      heroTitle="Kamakhya"
      heroDescription="A sacred journey to one of India’s most powerful Shakti Peethas, guided through devotion, ancient wisdom and inner reflection."
      overviewTitle="The Most Powerful Shakthi Peeth"
      overviewDescription="A sacred journey to the Kamakhya Shakti Peetha—where the Divine Feminine is worshipped as the eternal source of creation, transformation and spiritual power."
      overviewCards={[
        { icon: 'calendar_month', label: 'Duration', value: '9 Nights / 10 Days' },
        { icon: 'flight_takeoff', label: 'Arrival Place', value: 'Delhi' },
        { icon: 'calendar_today', label: 'Yatra Region', value: 'Assam' }
      ]}
      overviewRoute={[
        'Dashamahavidya Temples',
        'Umananda Temple',
        'Navagraha Temple',
        'Ugra Tara Temple',
        'Balaji TTD Temple',
        'Vasista Temple',
        'Bhima Shankar Temple'
      ]}
      showOverviewExtras={false}
      highlightFourthLabel="Spiritual Activities"
      registrationDestination="Kamakhya"
      registrationLabel="Kamakhya Yatra"
    />
  );
}
