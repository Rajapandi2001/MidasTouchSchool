import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, 
  FiUpload, 
  FiImage, 
  FiAlertCircle,
  FiTrash2
} from 'react-icons/fi';

const GalleryUploadModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    galleryphotos: []
  });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      handleFiles(files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = useCallback((files) => {
    const validFiles = files.filter(file => {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ 
          ...prev, 
          galleryphotos: 'Please select valid image files (JPEG, PNG, GIF, WebP)' 
        }));
        return false;
      }

      // Validate file size (10MB max)
      const maxSize = 10 * 1024 * 1024; // 10MB in bytes
      if (file.size > maxSize) {
        setErrors(prev => ({ 
          ...prev, 
          galleryphotos: `File "${file.name}" is too large. Maximum size is 10MB.` 
        }));
        return false;
      }

      return true;
    });

    if (validFiles.length > 0) {
      setFormData(prev => ({
        ...prev,
        galleryphotos: [...prev.galleryphotos, ...validFiles]
      }));
      setErrors(prev => ({ ...prev, galleryphotos: '' }));
    }
  }, []);

  const removeImage = useCallback((index) => {
    setFormData(prev => ({
      ...prev,
      galleryphotos: prev.galleryphotos.filter((_, i) => i !== index)
    }));
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (formData.galleryphotos.length === 0) {
      newErrors.galleryphotos = 'Please select at least one image';
    }

    if (formData.galleryphotos.length > 10) {
      newErrors.galleryphotos = 'Maximum 10 images allowed per upload';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.title, formData.galleryphotos.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            
            // Create new gallery item with mock data
            const newGalleryItem = {
              id: Date.now(), // Generate unique ID
              title: formData.title,
              description: formData.description,
              galleryphotos: formData.galleryphotos.map(file => file.name),
              created_at: new Date().toISOString()
            };

            console.log('New gallery item created:', newGalleryItem);
            
            // Call success callback after a short delay
            setTimeout(() => {
              onSuccess(newGalleryItem);
              setUploading(false);
              setFormData({
                title: '',
                description: '',
                galleryphotos: []
              });
            }, 500);
            
            return 100;
          }
          return prev + 20;
        });
      }, 200);

    } catch (error) {
      console.error('Error creating gallery item:', error);
      setErrors(prev => ({ 
        ...prev, 
        submit: 'Failed to create gallery item' 
      }));
      setUploading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Add Gallery Item
            </h2>
            <p className="text-gray-600 mt-1">
              Create new gallery entry with photos
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
            disabled={uploading}
          >
            <FiX size={24} />
          </motion.button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Upload Progress */}
          <AnimatePresence>
            {uploading && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Uploading {formData.galleryphotos.length} photo{formData.galleryphotos.length > 1 ? 's' : ''}...
                  </span>
                  <span className="text-sm text-gray-500">{Math.round(uploadProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                errors.title ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter gallery title"
              disabled={uploading}
            />
            {errors.title && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-sm mt-1 flex items-center space-x-1"
              >
                <FiAlertCircle size={14} />
                <span>{errors.title}</span>
              </motion.p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              placeholder="Enter gallery description"
              disabled={uploading}
            />
          </div>

          {/* Gallery Photos Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gallery Photos *
            </label>
            
            {/* Drag & Drop Area */}
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                dragActive 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-gray-300 hover:border-blue-400'
              } ${errors.galleryphotos ? 'border-red-300' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
                disabled={uploading}
              />
              
              <div className="space-y-4">
                <FiUpload className="mx-auto text-3xl text-gray-400" />
                
                <div>
                  <p className="text-gray-600 mb-2">
                    Drag & drop photos here or{' '}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                      disabled={uploading}
                    >
                      browse files
                    </button>
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports JPEG, PNG, GIF, WebP (Max 10MB per file)
                  </p>
                  <p className="text-sm text-gray-500">
                    Maximum 10 photos per gallery item
                  </p>
                </div>

                {formData.galleryphotos.length > 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-600 text-sm font-medium"
                  >
                    {formData.galleryphotos.length} photo{formData.galleryphotos.length > 1 ? 's' : ''} selected for gallery
                  </motion.p>
                )}
              </div>
            </div>

            {errors.galleryphotos && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-sm mt-1 flex items-center space-x-1"
              >
                <FiAlertCircle size={14} />
                <span>{errors.galleryphotos}</span>
              </motion.p>
            )}

            {/* Selected Photos Preview */}
            <AnimatePresence>
              {formData.galleryphotos.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-3"
                >
                  <h4 className="text-sm font-medium text-gray-700">Selected Photos:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {formData.galleryphotos.map((image, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="relative group border rounded-lg p-2"
                      >
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                          <img
                            src={URL.createObjectURL(image)}
                            alt={image.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-600 truncate" title={image.name}>
                              {image.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(image.size)}
                            </p>
                          </div>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeImage(index)}
                            className="text-red-500 hover:text-red-700 ml-2"
                            disabled={uploading}
                          >
                            <FiTrash2 size={14} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 rounded-xl p-4"
            >
              <div className="flex items-center space-x-2 text-red-700">
                <FiAlertCircle size={16} />
                <span className="text-sm font-medium">{errors.submit}</span>
              </div>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              disabled={uploading}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
            >
              Cancel
            </motion.button>
            
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={uploading || formData.galleryphotos.length === 0}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2 disabled:opacity-50 transition-all duration-200"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  <span>Creating Gallery...</span>
                </>
              ) : (
                <>
                  <FiUpload size={18} />
                  <span>Create Gallery Item</span>
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default GalleryUploadModal;