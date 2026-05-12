'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Clock, 
  TrendingUp, 
  CheckCircle2,
  PlayCircle
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const stats = [
    { label: 'Enrolled Courses', value: '4', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: '1', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Certificates', value: '1', icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Study Hours', value: '12h', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const currentCourses = [
    { title: 'AZ-900: Azure Fundamentals', progress: 75, instructor: 'Sarah Johnson', image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=400' },
    { title: 'React Masterclass 2024', progress: 30, instructor: 'David Chen', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.fullName || 'Student'}! 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            You have made great progress this week. Keep it up!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Current Courses */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                In Progress
              </h2>
              <Link href="/courses" className="text-sm font-medium text-blue-600 hover:underline">
                View all
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentCourses.map((course, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm group">
                  <div className="h-32 relative overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">{course.title}</h3>
                    <p className="text-xs text-slate-500 mb-4">Instructor: {course.instructor}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500 font-medium">Progress</span>
                        <span className="text-blue-600 font-bold">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar: Activity/Recommendations */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-4">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Completed Lesson 4: Azure AD</p>
                    <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
              <h3 className="font-bold text-lg mb-2">Claim your certificate!</h3>
              <p className="text-blue-100 text-sm mb-4">You finished "Cloud Security Fundamentals". Your official certificate is ready.</p>
              <button className="w-full bg-white text-blue-600 py-2 rounded-xl text-sm font-bold hover:bg-blue-50 transition-colors">
                Download Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
