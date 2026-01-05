import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const EventForm = ({ event, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    eventTitle: '',
    eventDescription: '',
    photos: [],
    eventDisplayPicture: [],
    shortNotes: '',
    longNotes: ''
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (event) {
      setFormData({
        eventTitle: event.eventTitle || '',
        eventDescription: event.eventDescription || '',
        photos: event.photos || [],
        eventDisplayPicture: event.eventDisplayPicture || [],
        shortNotes: event.shortNotes || '',
        longNotes: event.longNotes || ''
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'photos' || name === 'eventDisplayPicture') {
      // Handle multiple file uploads
      const fileList = Array.from(files);
      setFormData(prev => ({ ...prev, [name]: fileList }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const removeFile = (fieldName, index) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: prev[fieldName].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      // Handle file uploads if files are selected
      let uploadedPhotos = [];
      let uploadedDisplayPictures = [];

      // Upload photos
      if (formData.photos.length > 0) {
        for (const photo of formData.photos) {
          const uploadFormData = new FormData();
          uploadFormData.append('image', photo);
          // const uploadResponse = await eventsAPI.uploadImage(uploadFormData);
          // uploadedPhotos.push(uploadResponse.data.file_path);
          uploadedPhotos.push(URL.createObjectURL(photo)); // Temporary for demo
        }
      }

      // Upload display picture
      if (formData.eventDisplayPicture.length > 0) {
        const uploadFormData = new FormData();
        uploadFormData.append('image', formData.eventDisplayPicture[0]);
        // const uploadResponse = await eventsAPI.uploadImage(uploadFormData);
        // uploadedDisplayPictures.push(uploadResponse.data.file_path);
        uploadedDisplayPictures.push(URL.createObjectURL(formData.eventDisplayPicture[0])); // Temporary for demo
      }

      const eventData = {
        eventTitle: formData.eventTitle,
        eventDescription: formData.eventDescription,
        photos: uploadedPhotos,
        eventDisplayPicture: uploadedDisplayPictures,
        shortNotes: formData.shortNotes,
        longNotes: formData.longNotes
      };

      await onSubmit(eventData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">
            {event ? 'Edit Event' : 'Create New Event'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Title *
              </label>
              <input
                type="text"
                name="eventTitle"
                value={formData.eventTitle}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter event title"
              />
            </div>

            {/* Event Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Description
              </label>
              <textarea
                name="eventDescription"
                value={formData.eventDescription}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter event description"
              />
            </div>

            {/* Event Display Picture */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Display Picture
              </label>
              <input
                type="file"
                name="eventDisplayPicture"
                onChange={handleChange}
                accept="image/*"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {formData.eventDisplayPicture.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600 mb-2">Selected Display Picture:</p>
                  {formData.eventDisplayPicture.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                      <span className="text-sm text-gray-700">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile('eventDisplayPicture', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Photos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Photos
              </label>
              <input
                type="file"
                name="photos"
                onChange={handleChange}
                accept="image/*"
                multiple
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {formData.photos.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600 mb-2">Selected Photos:</p>
                  <div className="space-y-2">
                    {formData.photos.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile('photos', index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Short Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Notes
              </label>
              <textarea
                name="shortNotes"
                value={formData.shortNotes}
                onChange={handleChange}
                rows="2"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter short notes"
              />
            </div>

            {/* Long Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Long Notes
              </label>
              <textarea
                name="longNotes"
                value={formData.longNotes}
                onChange={handleChange}
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter detailed notes about the event"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <motion.button
                type="button"
                onClick={onCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={uploading}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-lg transition-colors duration-200"
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                disabled={uploading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200 flex items-center"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Saving...
                  </>
                ) : (
                  event ? 'Update Event' : 'Create Event'
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EventForm;