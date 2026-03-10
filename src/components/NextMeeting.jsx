import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const NextMeeting = ({ meeting }) => {
  if (!meeting) {
    return (
      <motion.div 
        className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center">
          <Calendar className="w-5 h-5 text-yellow-600 mr-2" />
          <span className="text-yellow-800 font-medium">No upcoming meetings</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center mb-2">
        <Calendar className="w-5 h-5 text-blue-600 mr-2" />
        <span className="text-blue-800 font-medium">Next Meeting Time</span>
      </div>
      
      <div className="text-blue-900 mb-2 leading-relaxed">
        {meeting.notice}
      </div>
      
      <div className="flex items-center text-sm text-blue-700 mb-1">
        <Clock className="w-4 h-4 mr-1" />
        <span>{meeting.date}</span>
      </div>
      
      <div className="flex items-center text-sm text-blue-700">
        <MapPin className="w-4 h-4 mr-1" />
        <span>Posted by: {meeting.noticeBy}</span>
      </div>
    </motion.div>
  );
};

export default NextMeeting;
