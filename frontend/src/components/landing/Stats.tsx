'use client';

import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Active Learners', value: '50k+', color: 'text-blue-600' },
  { label: 'Courses Published', value: '1,200+', color: 'text-indigo-600' },
  { label: 'Expert Instructors', value: '300+', color: 'text-purple-600' },
  { label: 'Success Rate', value: '98%', color: 'text-green-600' },
];

export default function Stats() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className={`text-4xl md:text-5xl font-black mb-2 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
