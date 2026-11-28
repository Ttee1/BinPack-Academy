import React from 'react';
import { useApp } from '../../context/AppContext';
import { Award, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/color-change-card';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../common/ScrollReveal';

export const SustainabilityPage: React.FC = () => {
  const { setActiveView } = useApp();

  const sdgInitiatives = [
    {
      number: '01',
      title: 'SDG 1: No Poverty',
      tag: 'SDG 1 · Grassroots Livelihoods',
      desc: 'Binpack’s initiatives aim to create economic opportunities within local communities by supporting waste collectors, recyclers, and small-scale entrepreneurs. Through fair pricing models and inclusive partnerships, the company ensures that individuals at the grassroots level benefit directly from the circular economy. This approach not only uplifts livelihoods but also fosters long-term financial stability for vulnerable groups.',
      imgSrc: '/assets/sustainability/sdg1.jpg'
    },
    {
      number: '11',
      title: 'SDG 11: Sustainable Cities & Communities',
      tag: 'SDG 11 · Urban Resiliency & Dumpsite Eradication',
      desc: 'Urban sustainability lies at the heart of Binpack’s mission. By promoting efficient waste management systems and encouraging community participation, the company contributes to cleaner, safer, and more resilient cities. The Adopt A Community Zero Waste to Landfill program empowers neighborhoods to take ownership of their open spaces by eradicating illegal dumping and converting them into functional open spaces and waste streams, transforming them into models of sustainable living.',
      imgSrc: '/assets/sustainability/sdg11.jpg'
    },
    {
      number: '12',
      title: 'SDG 12: Responsible Consumption & Production',
      tag: 'SDG 12 · Material Recovery & Circular Economy',
      desc: 'Binpack champions responsible production and consumption by promoting recycling, reuse, and resource efficiency. The company’s operations are designed to minimize waste generation and maximize material recovery. Through education, innovation, and collaboration with businesses and municipalities, Binpack drives a shift toward circular economy practices that reduce environmental impact and conserve natural resources.',
      imgSrc: '/assets/sustainability/sdg12.jpg'
    },
    {
      number: '13',
      title: 'SDG 13: Climate Action',
      tag: 'SDG 13 · Emissions Reduction & Decarbonization',
      desc: 'Addressing climate change is integral to Binpack’s sustainability agenda. By diverting waste from landfills, the company significantly reduces greenhouse gas emissions associated with decomposition and incineration. The Zero Waste to Landfill initiative directly contributes to lowering carbon footprints while fostering climate resilience within communities.',
      imgSrc: '/assets/sustainability/sdg13.jpg'
    },
    {
      number: '05',
      title: 'Adopt A Community Zero Waste to Landfill Initiative',
      tag: 'Community Transformation · Zero Waste to Landfill',
      desc: 'The Adopt A Community Zero Waste to Landfill program embodies Binpack’s holistic approach to sustainability. This initiative partners with local communities to implement waste segregation, recycling, and composting systems that ensure no waste ends up in landfills. It combines education, infrastructure support, and continuous engagement to build lasting behavioral change. Each participating community becomes a beacon of environmental responsibility, demonstrating that collective action can drive meaningful transformation.',
      imgSrc: '/assets/sustainability/adopt_community.jpg'
    },
    {
      number: '06',
      title: 'Conclusion & Long-Term Pledge',
      tag: 'Pledge to People, Planet & Future Generations',
      desc: 'Binpack’s commitment to sustainability extends beyond business—it is a pledge to people, the planet, and future generations. By aligning its efforts with the SDGs and implementing impactful programs like Adopt A Community Zero Waste to Landfill, Binpack continues to lead the way toward a cleaner, more equitable, and sustainable world where waste is recognized as a vital resource, not a burden.',
      imgSrc: '/assets/sustainability/conclusion.jpg'
    }
  ];

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen">
      {/* Header Banner with Provided Hero Image */}
      <section className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden border-b border-black/20">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/sustainability/adopt_community.jpg"
            alt="Binpack Sustainability and Circular Economy Impact"
            className="h-full w-full object-cover object-center"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/hero_banner.jpg';
            }}
          />
          {/* Subtle multi-layer overlay for crisp text contrast while keeping image visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-slate-950/25 lg:to-slate-950/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
              Driving sustainable change through the <span className="text-[#229938] drop-shadow-sm">circular economy</span>.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed drop-shadow-sm max-w-2xl">
              Binpack is deeply committed to measurable environmental and social impact. Guided by the United Nations Sustainable Development Goals (SDGs), we deliver cleaner communities, fair livelihood upliftment, and auditable resource conservation.
            </p>
          </div>
        </div>
      </section>

      {/* Adopt a Community Banner */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="rounded-none bg-[#006735] border border-emerald-700/60 p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
              <div className="relative z-10 max-w-3xl space-y-4">
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Adopt A Community: Zero Waste to Landfill
                </h2>
                <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
                  The Adopt A Community Zero Waste to Landfill program empowers neighborhoods to take active ownership of their local spaces. We work alongside community leaders in Soweto and Gauteng to eradicate illegal dumping sites and convert them into organized, thriving waste collection and recycling nodes.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-emerald-700/60">
                  <div>
                    <p className="text-2xl font-black text-[#FFD100]">400+</p>
                    <p className="text-xs text-emerald-200">Tonnes Diverted</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[#009FE3]">18+</p>
                    <p className="text-xs text-emerald-200">Cleaned Dumpsites</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[#88dc9e]">100%</p>
                    <p className="text-xs text-emerald-200">Transparent Payouts</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[#E6007E]">UN SDG</p>
                    <p className="text-xs text-emerald-200">1, 11, 12, 13</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SDGs Framework Grid using the About Us Card Style */}
      <section className="py-16 sm:py-24 bg-[#edf1ed] border-b border-emerald-950/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10">
            {/* Clean Section Header */}
            <ScrollReveal direction="up" className="flex gap-3 flex-col items-start">
              <h2 className="text-3xl md:text-5xl tracking-tight max-w-2xl font-extrabold text-left text-slate-950">
                Sustainability, Impact &amp; Global Goals
              </h2>
              <p className="text-base sm:text-lg max-w-2xl leading-relaxed tracking-normal text-slate-600 text-left">
                Guided by the United Nations Sustainable Development Goals (SDGs), our operations and community programs create measurable, circular impact across six core pillars.
              </p>
            </ScrollReveal>

            {/* SDG Cards using the exact same card style as About Us */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" staggerDelay={0.12}>
              {sdgInitiatives.map((item) => (
                <StaggerItem key={item.number} className="h-full">
                  <Card
                    number={item.number}
                    tag={item.tag}
                    heading={item.title}
                    description={item.desc}
                    imgSrc={item.imgSrc}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Action Box to Academy matching About Us sharp styling */}
            <ScrollReveal direction="up" delay={0.1}>
              <div className="relative overflow-hidden mt-6 rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] border-l-4 border-l-[#FFD100] p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Subtle ambient colorful flares */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#009FE3]/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#229938]/15 blur-3xl" />

                <div className="relative z-10 space-y-2 text-left">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Want to learn how to implement zero-waste programs in your community or company?
                  </h3>
                  <p className="text-sm text-slate-200/95 max-w-2xl leading-relaxed">
                    Binpack Academy offers self-paced toolkits, video modules, and practical blueprints designed for community champions, municipal officers, and ESG sustainability managers.
                  </p>
                </div>
                <button
                  onClick={() => setActiveView('courses')}
                  className="relative z-10 shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1db43b] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Award className="h-4 w-4" />
                  <span>Browse Sustainability Courses</span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
