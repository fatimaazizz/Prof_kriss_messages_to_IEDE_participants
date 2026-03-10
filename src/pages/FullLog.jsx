import React, { useState, useMemo } from 'react';
import { useNotices } from '../hooks/useNotices.js';
import NoticeCard from '../components/NoticeCard.jsx';
import FilterButtons from '../components/FilterButtons.jsx';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const FullLog = () => {
  const { data: notices, isLoading, error } = useNotices();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const filteredNotices = useMemo(() => {
    if (!notices) return [];
    
    let filtered = notices;
    
    // Filter by type
    if (activeFilter !== 'all') {
      filtered = filtered.filter(notice => notice.noticeType === activeFilter);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(notice => 
        notice.notice.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notice.noticeBy.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [notices, activeFilter, searchTerm]);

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Full Log</h1>
        <p className="text-gray-600">View all notices and meeting records</p>
      </motion.div>

      {/* Search and Filter Section with Animation */}
      <motion.div 
        className="bg-white rounded-lg shadow-sm border p-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Search Box */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search notice content or poster..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {/* Filter Buttons */}
        <FilterButtons 
          activeFilter={activeFilter} 
          onFilterChange={setActiveFilter} 
        />
        
        {/* Results Count */}
        <div className="text-sm text-gray-600">
          Showing {filteredNotices.length} notices
        </div>
      </motion.div>

      {/* Notices List with Staggered Animation */}
      <motion.div 
        className="space-y-4"
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice, index) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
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
    </div>
  );
};

export default FullLog;
