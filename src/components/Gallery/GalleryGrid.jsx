import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GalleryUploadModal from './GalleryUploadModal';
import { 
  FiImage, 
  FiPlus, 
  FiTrash2, 
  FiZoomIn,
  FiSearch,
  FiRefreshCw
} from 'react-icons/fi';

const GalleryGrid = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for frontend testing
  const mockGalleryItems = [
   
  ];

  // Use useCallback to prevent unnecessary re-renders
  const fetchGalleryItems = useCallback(async () => {
    try {
      // Simulate API call with mock data
      setTimeout(() => {
        setGalleryItems([...mockGalleryItems]);
        setLoading(false);
        setRefreshing(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching gallery items:', error);
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchGalleryItems();
  }, [fetchGalleryItems]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchGalleryItems();
  };

  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this gallery item?')) {
      try {
        setGalleryItems(prev => prev.filter(item => item.id !== itemId));
        console.log('Gallery item deleted successfully');
      } catch (error) {
        console.error('Error deleting gallery item:', error);
        alert('Error deleting gallery item');
      }
    }
  };

  const handleUploadSuccess = useCallback((newItem) => {
    setShowUpload(false);
    // Add new item to the list
    setGalleryItems(prev => [newItem, ...prev]);
  }, []);

  // Filter and search gallery items
  const filteredItems = galleryItems.filter(item => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower)
    );
  });

  // Sort items by creation date (newest first)
  const sortedItems = [...filteredItems].sort((a, b) => {
    return new Date(b.created_at) - new Date(a.created_at);
  });

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gallery Management</h1>
            <p className="text-gray-600 mt-1">Manage your photo gallery in table format</p>
          </div>
          <div className="w-32 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
        </div>
        
        {/* Loading skeleton for table */}
        <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200"></div>
            {[1, 2].map(row => (
              <div key={row} className="h-20 border-b border-gray-200">
                <div className="h-full flex items-center px-6 space-x-4">
                  <div className="h-4 bg-gray-200 rounded w-8"></div>
                  <div className="h-4 bg-gray-200 rounded flex-1"></div>
                  <div className="h-4 bg-gray-200 rounded flex-1"></div>
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                  <div className="h-8 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Photo Gallery</h1>
            <p className="text-gray-600 mt-2">Manage and organize your school photos</p>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Refresh Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-200 disabled:opacity-50"
            >
              <FiRefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
            </motion.button>

            {/* Upload Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowUpload(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <FiPlus size={20} />
              <span>Add Gallery Item</span>
            </motion.button>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 max-w-md"
          >
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search gallery by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Gallery Table */}
      <AnimatePresence mode="wait">
        {sortedItems.length > 0 ? (
          <motion.div
            key="gallery-table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      S.No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gallery Photos
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedItems.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 mr-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                            <FiImage className="text-blue-600" size={16} />
                          </div>
                          <div className="text-sm font-semibold text-gray-900 max-w-xs">
                            {item.title}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600 max-w-md">
                          {item.description || 'No description'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <FiImage className="mr-2 text-gray-400" size={16} />
                          <span className="font-medium">{item.galleryphotos.length}</span>
                          <span className="text-gray-500 ml-1">photo(s)</span>
                        </div>
                        {item.galleryphotos.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1 max-w-xs">
                            <details className="cursor-pointer">
                              <summary className="text-blue-600 hover:text-blue-800">
                                View file names
                              </summary>
                              <div className="mt-2 p-2 bg-gray-50 rounded text-gray-700">
                                {item.galleryphotos.map((photo, photoIndex) => (
                                  <div key={photoIndex} className="flex items-center space-x-2 py-1">
                                    <FiImage size={12} className="text-gray-400" />
                                    <span className="text-xs">{photo}</span>
                                  </div>
                                ))}
                              </div>
                            </details>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.created_at && new Date(item.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedItem(item)}
                            className="text-blue-600 hover:text-blue-900 flex items-center"
                          >
                            <FiZoomIn className="mr-1" size={14} />
                            View
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-red-600 hover:text-red-900 flex items-center"
                          >
                            <FiTrash2 className="mr-1" size={14} />
                            Delete
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          /* Empty State */
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-16"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiImage className="text-4xl text-blue-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {searchTerm ? 'No Gallery Items Found' : 'No Gallery Items Yet'}
            </h3>
            
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm 
                ? 'Try adjusting your search to find more gallery items.'
                : 'Start building your gallery by uploading photos and images for your school.'
              }
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowUpload(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <FiPlus size={20} />
              <span>Add Your First Gallery Item</span>
            </motion.button>

            {searchTerm && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => setSearchTerm('')}
                className="text-blue-600 hover:text-blue-700 font-medium mt-4"
              >
                Clear search and show all items
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedItem.title}</h2>
                
                {/* Main Image Placeholder */}
                <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-6">
                  <FiImage className="text-6xl text-gray-400" />
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Description</h3>
                  <p className="text-gray-700">{selectedItem.description || 'No description available'}</p>
                </div>

                {/* Gallery Photos */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Gallery Photos ({selectedItem.galleryphotos.length})</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {selectedItem.galleryphotos.map((photo, index) => (
                      <div key={index} className="bg-gray-100 rounded-lg p-3 text-center">
                        <FiImage className="mx-auto text-gray-400 mb-2" size={20} />
                        <p className="text-xs text-gray-600 truncate">{photo}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date Information */}
                <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
                  <span>Created: {selectedItem.created_at && new Date(selectedItem.created_at).toLocaleDateString()}</span>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-xl font-medium transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <GalleryUploadModal
            onClose={() => setShowUpload(false)}
            onSuccess={handleUploadSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryGrid;