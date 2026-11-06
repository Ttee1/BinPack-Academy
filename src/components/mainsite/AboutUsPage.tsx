import React from 'react';
import { useApp } from '../../context/AppContext';
import { Award } from 'lucide-react';
import { Card } from '@/components/ui/color-change-card';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../common/ScrollReveal';

export const AboutUsPage: React.FC = () => {
  const { setActiveView } = useApp();

  const strategicGoals = [
    {
      id: '01',
      title: 'Waste Reduction Tech',
      fullTitle: 'Develop Innovative Waste Reduction Technologies',
      desc: 'Our goal is to continuously research and develop advanced technologies that can effectively reduce waste at the source. By minimizing waste generation, we aim to decrease the environmental impact of our communities and encourage sustainable consumption patterns.',
      imgSrc: '/assets/about/sa_waste_tech_1790413881152.jpg'
    },
    {
      id: '02',
      title: 'Resource Recovery',
      fullTitle: 'Increase Resource Recovery and Recycling Rates',
      desc: 'We are committed to optimizing our processes to enhance resource recovery and improve recycling rates through smart separation technologies and infrastructure across local South African collection hubs.',
      imgSrc: '/assets/about/sa_resource_recovery_1790413892323.jpg'
    },
    {
      id: '03',
      title: 'Community Education',
      fullTitle: 'Foster Community Engagement and Education',
      desc: 'An informed community is essential for effective waste minimization. We aim to enhance public awareness and education through accredited workshops and masterclasses in townships and neighborhoods.',
      imgSrc: '/assets/about/sa_community_education_1790413911129.jpg'
    },
    {
      id: '04',
      title: 'Strategic Partnerships',
      fullTitle: 'Build Strong Partnerships for Sustainable Solutions',
      desc: 'Collaboration is key to achieving widespread impact. We seek to establish and strengthen partnerships with South African local governments, businesses, and grassroots reclaimer cooperatives.',
      imgSrc: '/assets/about/sa_partnerships_1790413921966.jpg'
    },
    {
      id: '05',
      title: 'Policy & Advocacy',
      fullTitle: 'Advocate for Policy Changes Supporting Waste Minimization',
      desc: 'We actively engage with policymakers to advocate for regulations and frameworks that support circular economy models and create enabling long-term economic incentives across South African municipalities.',
      imgSrc: '/assets/about/sa_policy_advocacy_1790413934443.jpg'
    },
    {
      id: '06',
      title: 'Progress Transparency',
      fullTitle: 'Monitor and Report Progress Transparently',
      desc: 'To ensure accountability and continuous improvement, we track and report real-time divert metrics and tonnage transparently to partners and municipal champions across Gauteng.',
      imgSrc: '/assets/about/sa_transparency_metrics_1790413947015.jpg'
    }
  ];

  return (
    <div className="bg-[#edf1ed] text-slate-900 min-h-screen">
      {/* Header Banner with Provided Hero Image */}
      <section className="relative py-20 sm:py-28 bg-slate-950 overflow-hidden border-b border-black/20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://hvtijepfqdowhvignrum.supabase.co/storage/v1/object/public/Binpack%20images/1790257216654-01a0d3a4-fd20-70d4-9bb7-96300c893c78.jpeg"
            alt="About Binpack Mission and Operations"
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle multi-layer overlay with opacity reduced by 5% so the image is more visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/65 to-slate-950/25 lg:to-slate-950/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
              Transforming waste into a <span className="text-[#229938] drop-shadow-sm">valuable resource</span>.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed drop-shadow-sm max-w-2xl">
              Leading the transition towards a zero-waste-to-landfill circular economy across South Africa through smart logistics, community empowerment, and accredited education.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Two-Column (Matched to official Binpack design) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left: Large 3D Binpack Ribbon Emblem */}
            <ScrollReveal direction="left" className="lg:col-span-5 flex items-center justify-center">
              <img
                src="/assets/aistudio/Binpack-emblem.png"
                alt="Binpack Emblem"
                className="w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[400px] h-auto object-contain select-none"
              />
            </ScrollReveal>

            {/* Right: About Binpack + Statements */}
            <ScrollReveal direction="right" className="lg:col-span-7 space-y-6 sm:space-y-7">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-955 tracking-tight">
                About Binpack
              </h2>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Vision Statement
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  At Binpack, we envision a world where waste is a resource, not a burden. Our goal is to create a sustainable future by revolutionizing waste management practices and promoting a circular economy. We aspire to lead the global transition towards greener, more efficient waste solutions that enhance the quality of life and preserve the planet for future generations.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Mission Statement
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our mission at Binpack is to innovate and implement cutting-edge waste management technologies that reduce environmental impact and optimize resource recovery. We are committed to fostering partnerships with communities, businesses, and governments to develop sustainable waste solutions. Through education, collaboration, and responsible practices, we aim to empower people to make informed choices that contribute to a cleaner, healthier world.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Strategic Goals & Objectives (Bento Grid) */}
      <section className="py-16 sm:py-24 bg-[#edf1ed] border-b border-emerald-950/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10">
            {/* Header without label graphic badge */}
            <ScrollReveal direction="up" className="flex gap-3 flex-col items-start">
              <h2 className="text-3xl md:text-5xl tracking-tight max-w-2xl font-extrabold text-left text-slate-950">
                Goals and Strategic Objectives
              </h2>
              <p className="text-base sm:text-lg max-w-2xl leading-relaxed tracking-normal text-slate-600 text-left">
                To align with our vision and mission of transforming waste into a resource, Binpack has established a series of strategic goals focused on waste minimization.
              </p>
            </ScrollReveal>

            {/* Strategic Goals Cards using ColorChangeCard Style */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" staggerDelay={0.1}>
              {strategicGoals.map((goal) => (
                <StaggerItem key={goal.id} className="h-full">
                  <Card
                    number={goal.id}
                    heading={goal.title}
                    description={goal.desc}
                    imgSrc={goal.imgSrc}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Academy Connection Box */}
            <ScrollReveal direction="up" delay={0.1}>
              <div className="relative overflow-hidden mt-6 rounded-none bg-gradient-to-br from-[#0c1b30] via-[#0f233d] to-[#081324] border-l-4 border-l-[#FFD100] p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Subtle ambient colorful flares */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#009FE3]/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#229938]/15 blur-3xl" />

                <div className="relative z-10 space-y-2 text-left">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Explore the Binpack Academy
                  </h3>
                  <p className="text-sm text-slate-200/95 max-w-2xl leading-relaxed">
                    Binpack Academy directly operationalizes our education and capacity-building objectives by delivering accredited training, toolkits, and practitioner certificates to learners across South Africa.
                  </p>
                </div>
                <button
                  onClick={() => setActiveView('academy')}
                  className="relative z-10 shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#229938] hover:bg-[#1db43b] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Award className="h-4 w-4" />
                  <span>Visit Binpack Academy</span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
