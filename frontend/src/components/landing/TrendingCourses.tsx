'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const courses = [
  {
    id: 1,
    title: 'Azure Solutions Architect Expert (AZ-305)',
    instructor: 'Dr. Sarah Smith',
    rating: 4.9,
    students: '12,400',
    duration: '45h 30m',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    tag: 'Bestseller',
  },
  {
    id: 2,
    title: 'Machine Learning on Azure with Python',
    instructor: 'John Doe',
    rating: 4.8,
    students: '8,200',
    duration: '32h 15m',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800',
    tag: 'Trending',
  },
  {
    id: 3,
    title: 'Kubernetes & Docker Mastery for DevOps',
    instructor: 'Alex Rivera',
    rating: 4.9,
    students: '15,000',
    duration: '28h 45m',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800',
    tag: 'Advanced',
  },
];

export default function TrendingCourses() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Courses</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl">
              Learn from the best in the industry with our most popular and highly-rated courses.
            </p>
          </div>
          <Link href="/courses" className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
            View All Courses <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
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
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm mb-6 font-medium">By {course.instructor}</p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
                  <div className="flex items-center text-slate-500 text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <button className="text-blue-600 font-bold text-sm hover:underline">
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
