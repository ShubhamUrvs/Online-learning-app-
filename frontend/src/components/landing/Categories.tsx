'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Brain, Terminal, Database, ShieldCheck, Layout } from 'lucide-react';

const categories = [
  { name: 'Cloud Computing', icon: Cloud, count: '120+ Courses', color: 'bg-blue-500' },
  { name: 'Artificial Intelligence', icon: Brain, count: '85+ Courses', color: 'bg-purple-500' },
  { name: 'DevOps & SRE', icon: Terminal, count: '60+ Courses', color: 'bg-green-500' },
  { name: 'Data Engineering', icon: Database, count: '45+ Courses', color: 'bg-orange-500' },
  { name: 'Cyber Security', icon: ShieldCheck, count: '70+ Courses', color: 'bg-red-500' },
  { name: 'Full Stack Dev', icon: Layout, count: '110+ Courses', color: 'bg-indigo-500' },
];

export default function Categories() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Categories</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Find the right path for your career. From cloud architecture to advanced AI, we have you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className={`${category.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform`}>
                <category.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-1">{category.name}</h3>
              <p className="text-sm text-slate-500">{category.count}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
