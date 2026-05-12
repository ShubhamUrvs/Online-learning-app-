'use client';

import { motion } from 'framer-motion';
import { Server, Database, Cloud, Shield, Network, Zap } from 'lucide-react';

const architecture = [
  {
    title: 'Frontend Tier (Azure VM)',
    icon: <Server className="w-8 h-8 text-blue-400" />,
    description: 'Next.js 14 application serving the premium UI, optimized with server-side rendering.',
    details: ['Ubuntu 22.04 LTS', 'Node.js 18', 'PM2 Process Manager', 'Next.js 14']
  },
  {
    title: 'Backend API Tier (Azure VM)',
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    description: 'Node.js + Express REST API handling authentication, course logic, and business rules.',
    details: ['Ubuntu 22.04 LTS', 'Express.js', 'Prisma ORM', 'JWT Auth']
  },
  {
    title: 'Database (Azure PostgreSQL)',
    icon: <Database className="w-8 h-8 text-indigo-400" />,
    description: 'Managed PostgreSQL Flexible Server for secure, relational data storage.',
    details: ['Flexible Server', 'PostgreSQL 15', 'Encrypted at rest', 'Daily backups']
  },
  {
    title: 'Storage (Azure Blob Storage)',
    icon: <Cloud className="w-8 h-8 text-sky-400" />,
    description: 'Highly available storage for course materials, PDFs, thumbnails, and profile images.',
    details: ['Blob Service', 'Private Containers', 'CDN Integration ready', 'Global availability']
  },
  {
    title: 'Network (Azure VNet)',
    icon: <Network className="w-8 h-8 text-green-400" />,
    description: 'Isolated virtual network with three subnets to separate traffic tiers.',
    details: ['Frontend Subnet', 'Backend Subnet', 'Database Subnet', 'Private Link ready']
  },
  {
    title: 'Security (Azure NSG)',
    icon: <Shield className="w-8 h-8 text-red-400" />,
    description: 'Network Security Groups enforcing strict inbound/outbound traffic rules.',
    details: ['Port 80/443 Allow', 'Port 5000 (Backend) restricted', 'SSH restricted', 'Traffic filtering']
  }
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400"
          >
            Cloud Architecture
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto"
          >
            AzureLearn is built on enterprise-grade Microsoft Azure infrastructure, ensuring maximum uptime, security, and scalability.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {architecture.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition-all group"
            >
              <div className="mb-4 p-3 rounded-lg bg-slate-800 w-fit group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400 mb-6">{item.description}</p>
              <ul className="space-y-2">
                {item.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-center text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Visual Diagram Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 p-12 rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-500/30 text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Infrastructure Flow</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700 w-40">User Browser</div>
            <div className="text-indigo-500 font-bold hidden md:block">→</div>
            <div className="p-4 bg-blue-900 rounded-lg border border-blue-700 w-40">Frontend VM</div>
            <div className="text-indigo-500 font-bold hidden md:block">→</div>
            <div className="p-4 bg-indigo-900 rounded-lg border border-indigo-700 w-40">Backend API</div>
            <div className="text-indigo-500 font-bold hidden md:block">↓</div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mt-4">
            <div className="w-40"></div>
            <div className="w-40 hidden md:block"></div>
            <div className="w-40 hidden md:block"></div>
            <div className="p-4 bg-slate-800 rounded-lg border border-slate-700 w-40">PostgreSQL / Blob</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}