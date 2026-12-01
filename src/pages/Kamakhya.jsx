import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroBackground from '../components/HeroBackground';

const itinerary = [
  {
    day: 'Day 1',
    title: 'Arrival in Guwahati',
    description: 'Arrive in Guwahati, settle in and begin the yatra with an orientation on the sacred traditions of Kamakhya.'
  },
  {
    day: 'Day 2',
    title: 'Kamakhya Darshan',
    description: 'Visit the Kamakhya Temple on Nilachal Hill and spend time in prayer, contemplation and guided scripture learning.'
  },
  {
    day: 'Day 3',
    title: 'Shakti Peetha Journey',
    description: 'Explore the surrounding sacred spaces and deepen the pilgrimage through the stories and spiritual significance of the Shakti Peetha.'
  },
  {
    day: 'Day 4',
    title: 'Departure',
    description: 'Conclude the yatra with a final prayer and depart with the blessings and inner stillness of Kamakhya.'
  }
];

export default function Kamakhya() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F2EB] text-[#2C2119]">
      <Navbar />

      <section className="relative min-h-screen w-full overflow-hidden">
        <HeroBackground
          src="/kamakhya-cover.png"
          mobileSrc="/kamakhya-mobile.png"
          alt="Kamakhya Temple"
          imageClassName="object-center"
          overlayClassName="bg-gradient-to-b from-black/25 via-black/35 to-black/70"
        />
        <div className="relative z-10 flex min-h-screen items-end px-[5%] pb-20 pt-[130px] lg:px-[8%]">
          <div className="max-w-[680px] text-white">
            <Link to="/yatra#shrines-we-cover" className="mb-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>
              Back to Yatra
            </Link>
            <span className="mb-5 block text-[13px] font-semibold uppercase tracking-[0.2em] text-[#E8C58B]">Sacred Destination</span>
            <h1 className="mb-5 font-display text-[56px] font-medium leading-[1] tracking-[-0.03em] md:text-[76px]">Kamakhya Yatra</h1>
            <p className="max-w-[620px] font-body text-[18px] font-light leading-[1.8] text-white/85">
              A sacred journey to one of India’s most powerful Shakti Peethas, guided through devotion, ancient wisdom and inner reflection.
            </p>
          </div>
        </div>
      </section>

      <main>
        <section className="px-[5%] py-[110px] lg:px-[8%]">
          <div className="mx-auto max-w-[1100px]">
            <div className="mb-14 max-w-[700px]">
              <span className="mb-4 block text-[13px] font-semibold uppercase tracking-[0.2em] text-[#C89A58]">The Journey</span>
              <h2 className="mb-6 font-display text-[42px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[56px]">Kamakhya Itinerary</h2>
              <p className="font-body text-[17px] font-light leading-[1.8] text-[#776D64]">
                Move through the sacred landscape of Nilachal Hill with time for darshan, learning and quiet contemplation.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {itinerary.map((item) => (
                <article key={item.day} className="rounded-[20px] border border-black/5 bg-[#FBF8F4] p-7 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                  <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#C89A58]">{item.day}</span>
                  <h3 className="mb-3 font-display text-[26px] font-medium text-[#2C2119]">{item.title}</h3>
                  <p className="font-body text-[15px] font-light leading-[1.7] text-[#776D64]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
