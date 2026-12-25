import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    src: '/images/hero-portrait.jpg',
    fallback: '/images/donor-nurse.jpg',
    caption: 'Warm donor check-in & bedside support',
    tag: 'Donor Care',
    span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
    aspect: 'aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    src: '/images/donor-nurse.jpg',
    fallback: '/images/hero-donation.jpg',
    caption: 'Comfortable reclining donation suites',
    tag: 'Clinic Suite',
    span: 'lg:col-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/medical-team.jpg',
    fallback: '/images/care-lab.jpg',
    caption: 'Qualified doctors coordinating blood banks',
    tag: 'Medical Team',
    span: 'lg:col-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/community-drive.jpg',
    fallback: '/images/hero-donation.jpg',
    caption: 'Neighborhood voluntary donation drives',
    tag: 'Community',
    span: 'lg:col-span-1',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/care-lab.jpg',
    fallback: '/images/medical-team.jpg',
    caption: 'Licensed laboratory typing & cross-match',
    tag: 'Safety First',
    span: 'lg:col-span-1',
    aspect: 'aspect-[4/3]',
  },
];

export function DonorPhotoMosaic() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-app">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <Camera className="h-3.5 w-3.5" />
              <span>Inside the Network</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Real care, real{' '}
              <span className="font-serif font-medium italic text-crimson">community</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-navy-muted">
            Every donation coordinated through BloodLink takes place at a clean, licensed hospital
            or community blood center.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.caption}
                className={`${item.aspect} w-full object-cover object-top transition-transform duration-500 group-hover:scale-105`}
                onError={(e) => {
                  e.currentTarget.src = item.fallback;
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                <span className="inline-flex rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.tag}
                </span>
                <p className="mt-1.5 text-sm font-bold leading-snug">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
