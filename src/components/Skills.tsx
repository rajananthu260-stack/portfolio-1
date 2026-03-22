'use client';

import React from 'react';
import { motion } from 'framer-motion';

const professionalSkills = [
  'Accounts Payable & Receivable',
  'Payroll Preparation',
  'WPS Processing',
  'VAT Filing & Compliance (UAE VAT)',
  'Bank Reconciliation',
  'Ledger Maintenance',
  'Financial Statements Preparation',
  'Invoicing & Billing',
  'General Ledger & Journal Entries',
  'Audit Support & Documentation'
];

const softwareSkills = [
  'Microsoft Excel (Advanced)',
  'Oracle Software',
  'Tally ERP',
  'Tally Prime',
  'Microsoft Word',
  'Outlook & Teams',
  'Powerpoint Presentation'
];

export function Skills() {
  return (
    <section className="py-24 px-6 md:px-12 xl:px-24 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold mb-16 text-white border-b border-white/10 pb-6 inline-block">
          Skills & Expertise
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Professional Skills */}
          <div>
            <h4 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              Professional Skills
            </h4>
            <div className="flex flex-wrap gap-3">
              {professionalSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-sm hover:bg-white/10 hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Software Skills */}
          <div>
            <h4 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              Software Proficiency
            </h4>
            <div className="flex flex-wrap gap-3">
              {softwareSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-100 text-sm hover:bg-teal-500/20 transition-colors cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
