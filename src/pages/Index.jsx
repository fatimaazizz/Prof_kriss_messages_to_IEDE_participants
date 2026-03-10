import React, { useState, useMemo } from 'react';
import { useNotices } from '../hooks/useNotices.js';
import NoticeCard from '../components/NoticeCard.jsx';
import FilterButtons from '../components/FilterButtons.jsx';
import NextMeeting from '../components/NextMeeting.jsx';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Index = () => {
  const { data: notices, isLoading, error } = useNotices();
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const filteredNotices = useMemo(() => {
    if (!notices) return [];
    
    let filtered = notices;
    if (activeFilter !== 'all') {
      filtered = notices.filter(notice => notice.noticeType === activeFilter);
    }
    
    return filtered.slice(0, 10); // Only show the latest 10
  }, [notices, activeFilter]);

  const nextMeeting = useMemo(() => {
    if (!notices) return null;
    return notices.find(notice => notice.noticeType === 'Meeting');
  }, [notices]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2 text-red-600">
          <AlertCircle className="w-6 h-6" />
          <span>Failed to load, please try again later</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Title Section with Animation */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-center mb-2">
          <Sparkles className="w-6 h-6 text-blue-500 mr-2" />
          <h1 className="text-3xl font-bold text-gray-900">IEDE New Member Briefing</h1>
          <Sparkles className="w-6 h-6 text-blue-500 ml-2" />
        </div>
        <p className="text-gray-600">Welcome to our team! Please check the latest notices and meeting schedules.</p>
      </motion.div>

      {/* Next Meeting Time with Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <NextMeeting meeting={nextMeeting} />
      </motion.div>

      {/* Start Here Section with Animation */}
      <motion.div 
        className="bg-white rounded-lg shadow-sm border p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Start Here</h2>
        <p className="text-gray-600 mb-4">
          Here is a summary of recent notices to help you quickly understand team dynamics and important matters.
        </p>
        
        {/* Filter Buttons */}
        <FilterButtons 
          activeFilter={activeFilter} 
          onFilterChange={setActiveFilter} 
        />
      </motion.div>

      {/* Notices List with Staggered Animation */}
      <motion.div 
        className="space-y-4"
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice, index) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <NoticeCard notice={notice} />
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No notices found matching the criteria
          </div>
        )}
      </motion.div>

      {/* View Full Log Link with Animation */}
      <motion.div 
        className="text-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <a 
          href="/full-log" 
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
        >
          View Full Log
        </a>
      </motion.div>
    </div>
  );
};

export default Index;
