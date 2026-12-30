import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { TRANSFORM360_PHASES } from '@/data/consultingData';

interface Transform360Props {
  compact?: boolean;
}

const Transform360: React.FC<Transform360Props> = ({ compact = false }) => {
  return (
    <section className={`${compact ? 'py-12' : 'py-10 md:py-12'} bg-white`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-700 text-[11px] font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4">
            Proprietary Methodology
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ITWala Transform360™
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            A structured four-phase consulting delivery framework turning technology challenges into measurable business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRANSFORM360_PHASES.map((phase, idx) => (
            <motion.div
              key={phase.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col hover:border-primary-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-[0.18em] text-primary-600 bg-primary-50 border border-primary-100 px-2.5 py-1 rounded-full">
                  PHASE {phase.number}
                </span>
                <span className="text-xs font-extrabold tracking-widest text-gray-400">
                  {phase.key}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{phase.summary}</p>

              <ul className="space-y-2 mb-5 flex-1">
                {phase.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-gray-200 mt-auto">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  Key Deliverable
                </div>
                <div className="text-xs font-semibold text-gray-900">{phase.deliverable}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/book-consultation?service=Technology+Transformation"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            Start with Phase 1: Technology Health Check
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Transform360;
