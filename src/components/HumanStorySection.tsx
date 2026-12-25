import { motion } from 'framer-motion';
import { HeartHandshake, ShieldCheck, Stethoscope, Users } from 'lucide-react';

const STORY_CARDS = [
  {
    src: '/images/voluntary-donor.jpg',
    fallback: '/images/donor-nurse.jpg',
    tag: 'Voluntary Donation',
    title: 'A quiet choice to help someone else',
    description:
      'Voluntary donors step forward out of kindness—making it easier for families and licensed blood banks to respond when urgent needs arise.',
    icon: HeartHandshake,
  },
  {
    src: '/images/helping-hands.jpg',
    fallback: '/images/community-drive.jpg',
    tag: 'During Emergencies',
    title: 'Calm coordination reduces confusion',
    description:
      'Clear blood group, city, and area filtering helps organize outreach respectfully instead of relying on scattered forwards.',
    icon: ShieldCheck,
  },
  {
    src: '/images/health-specialists.jpg',
    fallback: '/images/medical-team.jpg',
    tag: 'Responsible Care',
    title: 'Medical teams always lead the process',
    description:
      'Donor screening, blood testing, cross-matching, and transfusion belong solely in the hands of qualified healthcare professionals.',
    icon: Stethoscope,
  },
  {
    src: '/images/humanitarian-drive.jpg',
    fallback: '/images/community-drive.jpg',
    tag: 'Community Participation',
    title: 'Neighbors supporting humanitarian causes',
    description:
      'Local participation transforms awareness into readiness—building a reliable, privacy-respecting community directory over time.',
    icon: Users,
  },
];

export function HumanStorySection() {
  return (
    <section className="bg-iceblue-soft py-16 sm:py-24">
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-iceblue-border bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson shadow-soft">
            Human Connection
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Behind Every Request, There&apos;s a{' '}
            <span className="font-serif font-medium italic text-crimson">Human Story.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
            No invented testimonials or fictional quotes—just real healthcare imagery reflecting why
            calm, voluntary, and responsible blood donor coordination matters.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STORY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.tag}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-iceblue-border bg-white shadow-soft transition-shadow hover:shadow-elevated"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={card.src}
                    alt={card.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = card.fallback;
                    }}
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-crimson shadow-soft backdrop-blur-sm">
                    <Icon className="h-3 w-3" />
                    {card.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-extrabold text-navy">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-muted sm:text-sm">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
