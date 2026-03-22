'use client';

import React from 'react';
import { motion } from 'framer-motion';

const education = [
  {
    degree: 'Master of Commerce, Finance',
    institution: 'College of Applied Science, Adoor',
    university: 'University of Kerala',
    year: '2021 – 2023',
  },
  {
    degree: 'Bachelor of Commerce, Finance & Taxation',
    institution: 'El-Shaddai College of Applied Science, Adoor',
    university: 'University of Kerala',
    year: '2018 – 2021',
  }
];

const certifications = [
  'DGJ Academy, Dubai: Microsoft Excel [beg - Adv] Course.',
  '15 Days internship in Ambuja Cements, Kochi: Leading Cement Manufacturers in India.',
  'Diploma In Financial Accounting: Certified Course on Accounting ERP Software.',
  'Institute of Language Management: Certified Course on English Communication.'
];

export function Education() {
  return (
    <section className="min-h-screen bg-[#121212] py-32 px-6 md:px-12 xl:px-24">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold mb-16 text-white border-b border-white/10 pb-6 inline-block">
          Education & Training
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <h4 className="text-2xl font-semibold text-white mb-10">Academic Qualifications</h4>
            <div className="relative border-l border-neutral-800 ml-4 space-y-12">
              {education.map((edu, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="relative pl-8"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
                  
                  <span className="text-teal-400 font-mono text-sm block mb-2">{edu.year}</span>
                  <h5 className="text-xl font-bold text-white mb-1">{edu.degree}</h5>
                  <p className="text-neutral-300 font-medium mb-1">{edu.institution}</p>
                  <p className="text-neutral-400 text-sm">{edu.university}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications List */}
          <div className="lg:col-span-5">
            <h4 className="text-2xl font-semibold text-white mb-10">Training & Certifications</h4>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors"
                >
                  <p className="text-neutral-300 leading-relaxed text-sm">
                    {cert}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
