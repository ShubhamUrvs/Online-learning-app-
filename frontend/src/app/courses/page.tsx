'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  Users, 
  Clock, 
  ChevronRight,
  Zap,
  Shield,
  Layout,
  Terminal,
  Database,
  Brain
} from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  { name: 'All', icon: Layout },
  { name: 'Cloud Computing', icon: Zap },
  { name: 'Cybersecurity', icon: Shield },
  { name: 'Development', icon: Terminal },
  { name: 'Data Science', icon: Database },
  { name: 'AI & ML', icon: Brain },
];

const courses = [
  {
    id: '1',
    title: 'AZ-900: Azure Fundamentals',
    instructor: 'Sarah Johnson',
    rating: 4.8,
    students: '12.4k',
    duration: '18h 30m',
    price: 'Free',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=800',
    tag: 'Beginner',
    category: 'Cloud Computing'
  },
  {
    id: '2',
    title: 'React Masterclass 2024',
    instructor: 'David Chen',
    rating: 4.9,
    students: '8.2k',
    duration: '24h 15m',
    price: '$89.99',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800',
    tag: 'Advanced',
    category: 'Development'
  },
  {
    id: '3',
    title: 'Ethical Hacking Bootcamp',
    instructor: 'Alex Rivera',
    rating: 4.7,
    students: '15.1k',
    duration: '32h 45m',
    price: '$99.99',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800',
    tag: 'Intermediate',
    category: 'Cybersecurity'
  },
  {
    id: '4',
    title: 'AI-102: Azure AI Engineer',
    instructor: 'Dr. Michael Brown',
    rating: 4.9,
    students: '5.4k',
    duration: '28h 10m',
    price: '$129.99',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800',
    tag: 'Advanced',
    category: 'AI & ML'
  },
];

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div className="max-w-xl w-full">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Explore Courses</h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search for courses, instructors, or skills..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <cat.icon className="h-4 w-4" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md dark:bg-slate-900/90 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-slate-100 dark:border-slate-800">
                  {course.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-bold ml-1">{course.rating}</span>
                  </div>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <div className="flex items-center text-slate-500 text-sm">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6">By {course.instructor}</p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-lg font-black text-slate-900 dark:text-white">{course.price}</span>
                  <button className="flex items-center gap-1 text-blue-600 font-bold text-sm hover:gap-2 transition-all">
                    Enroll Now <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
