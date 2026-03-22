'use client';

import React from 'react';
import { motion } from 'framer-motion';

const experience = [
  {
    role: 'Accounts Assistant',
    company: 'DG Jones & Partners, Dubai',
    companyDescription: 'An International Organization focused on Quantity Surveying & Engineering works, both Pre & Post Contract Construction Services.',
    description: 'Bookkeeping, internal auditing, VAT return filing on FTA portal, and payroll/WPS preparation.',
    year: 'Nov 2024 - Present',
  },
  {
    role: 'Accountant Cum Audit Assistant',
    company: 'C.A Varghese Mathew & Associates, Kerala',
    companyDescription: 'A well-known firm in South India specializing in Accounting, Auditing, Financial Management, GST, and Taxation.',
    description: 'Tax and internal audits, ledger scrutiny, bank reconciliations, and financial forecasts.',
    year: 'Aug 2023 - Aug 2024',
  }
];

export function Projects() {
  return (
    <section className="min-h-screen bg-[#121212] py-32 px-6 md:px-12 xl:px-24">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold mb-16 text-white border-b border-white/10 pb-6 inline-block">
          Professional Experience
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:bg-white/10 transition-colors duration-500 cursor-pointer h-96"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="z-10">
                <p className="text-neutral-400 font-mono text-sm mb-4">
                  // {exp.year}
                </p>
                <h4 className="text-2xl font-semibold text-white mb-2 group-hover:-translate-y-1 transition-transform duration-300">
                  {exp.role}
                </h4>
                <p className="text-teal-300 font-medium mb-1">{exp.company}</p>
                {exp.companyDescription && (
                  <p className="text-teal-500/80 text-xs italic mb-4 line-clamp-2">{exp.companyDescription}</p>
                )}
              </div>

              <p className="text-neutral-300 leading-relaxed z-10 group-hover:text-white transition-colors duration-300">
                {exp.description}
              </p>
              
              <div className="absolute top-8 right-8 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
