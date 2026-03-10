import { Calendar, User, Image as ImageIcon, Tag, Download } from 'lucide-react';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NoticeCard = ({ notice }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const getTypeColor = (type) => {
    switch (type) {
      case 'Action':
        return 'bg-red-100 text-red-800';
      case 'Meeting':
        return 'bg-blue-100 text-blue-800';
      case 'Resource':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownload = (fileUrl, fileName) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-sm border p-4 mb-4 hover:shadow-md transition-shadow"
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">{notice.date}</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(notice.noticeType)}`}>
          {notice.noticeType}
        </span>
      </div>
      
      <p className="text-gray-900 mb-3 leading-relaxed break-words">
        {notice.notice}
      </p>
      
      {/* File Attachments */}
      {notice.attachments && notice.attachments.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Attachments:</h4>
          <div className="space-y-2">
            {notice.attachments.map((attachment, index) => (
              <motion.div 
                key={index} 
                className="flex items-center justify-between bg-gray-50 p-2 rounded"
                whileHover={{ backgroundColor: "#f1f5f9" }}
              >
                <div className="flex items-center">
                  {attachment.type === 'image' ? (
                    <ImageIcon className="w-4 h-4 text-blue-500 mr-2" />
                  ) : (
                    <Download className="w-4 h-4 text-gray-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-700">{attachment.name}</span>
                </div>
                <motion.button
                  onClick={() => handleDownload(attachment.url, attachment.name)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      
      {/* Image Preview */}
      {notice.images && notice.images.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Images:</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {notice.images.map((image, index) => (
              <motion.div 
                key={index} 
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <img
                  src={image.url}
                  alt={image.alt || `Attachment ${index + 1}`}
                  className="w-full h-24 object-cover rounded border hover:border-blue-400 transition-colors"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity rounded flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex items-center text-sm text-gray-500">
        <User className="w-4 h-4 mr-1" />
        <span>{notice.noticeBy}</span>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            className="relative max-w-4xl max-h-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <button 
              className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-gray-300 z-10"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.alt || 'Full size image'} 
              className="max-w-full max-h-full object-contain rounded"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default NoticeCard;
