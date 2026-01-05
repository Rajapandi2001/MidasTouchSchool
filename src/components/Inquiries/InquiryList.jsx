import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { inquiriesAPI } from '../../services/api';
import { 
  FiMessageSquare, 
  FiSearch, 
  FiFilter,
  FiRefreshCw,
  FiEye,
  FiTrash2,
  FiMail,
  FiUser,
  FiCalendar,
  FiX,
  FiEdit3,
  FiAlertCircle,
  FiClock,
  FiCheckCircle,
  FiFileText,
  FiBook,
  FiDollarSign,
  FiHome,
  FiGlobe,
  FiAward
} from 'react-icons/fi';

// Dummy data for testing
const dummyInquiries = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@example.com',
    subject: 'Course Registration Issue',
    message: 'I am having trouble registering for the Advanced Mathematics course. The system shows an error message when I try to submit my registration.',
    status: 'new',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    subject: 'Scholarship Application Status',
    message: 'I applied for the merit scholarship three weeks ago but haven\'t received any update. Could you please check the status of my application?',
    status: 'in_progress',
    created_at: '2024-01-14T14:20:00Z'
  },
  {
    id: 3,
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    subject: 'Transcript Request',
    message: 'I need an official transcript for my graduate school application. What is the process and how long does it take to receive the transcript?',
    status: 'resolved',
    created_at: '2024-01-13T09:15:00Z'
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    subject: 'Dormitory Accommodation',
    message: 'I would like to request a room change due to medical reasons. Please let me know what documentation is required and the procedure for room transfer.',
    status: 'new',
    created_at: '2024-01-12T16:45:00Z'
  },
  {
    id: 5,
    name: 'Robert Wilson',
    email: 'robert.w@example.com',
    subject: 'Tuition Fee Payment Plan',
    message: 'I would like to set up a payment plan for the upcoming semester tuition fees. What options are available and how can I apply for them?',
    status: 'in_progress',
    created_at: '2024-01-11T11:30:00Z'
  },
  {
    id: 6,
    name: 'Lisa Anderson',
    email: 'lisa.anderson@example.com',
    subject: 'Internship Credit Transfer',
    message: 'I completed an internship last summer and would like to transfer the credits towards my degree requirements. What paperwork do I need to submit?',
    status: 'new',
    created_at: '2024-01-10T13:20:00Z'
  },
  {
    id: 7,
    name: 'David Miller',
    email: 'david.miller@example.com',
    subject: 'Library Book Late Fee',
    message: 'I believe I was charged a late fee incorrectly for a book I returned on time. Can you please review my account and remove the late fee if appropriate?',
    status: 'resolved',
    created_at: '2024-01-09T15:10:00Z'
  },
  {
    id: 8,
    name: 'Jennifer Taylor',
    email: 'jennifer.t@example.com',
    subject: 'Study Abroad Program',
    message: 'I am interested in the study abroad program for next semester. Could you send me information about available destinations and application deadlines?',
    status: 'in_progress',
    created_at: '2024-01-08T10:05:00Z'
  }
];

const InquiryList = () => {
  const [inquiries, setInquiries] = useState([]);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [useDummyData, setUseDummyData] = useState(false);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const response = await inquiriesAPI.getAll();
      setInquiries(response.data.inquiries || []);
      setUseDummyData(false);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
      // Fallback to dummy data if API fails
      setInquiries(dummyInquiries);
      setUseDummyData(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchInquiries();
  };

  const handleStatusUpdate = async (inquiryId, newStatus) => {
    try {
      if (!useDummyData) {
        await inquiriesAPI.update(inquiryId, { status: newStatus });
      }
      setInquiries(inquiries.map(inquiry => 
        inquiry.id === inquiryId ? { ...inquiry, status: newStatus } : inquiry
      ));
      
      if (selectedInquiry && selectedInquiry.id === inquiryId) {
        setSelectedInquiry({...selectedInquiry, status: newStatus});
      }
    } catch (error) {
      console.error('Error updating inquiry status:', error);
      alert('Error updating inquiry status');
    }
  };

  const handleDeleteInquiry = async (inquiryId) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        if (!useDummyData) {
          await inquiriesAPI.delete(inquiryId);
        }
        setInquiries(inquiries.filter(inquiry => inquiry.id !== inquiryId));
        
        if (selectedInquiry && selectedInquiry.id === inquiryId) {
          setSelectedInquiry(null);
        }
      } catch (error) {
        console.error('Error deleting inquiry:', error);
        alert('Error deleting inquiry');
      }
    }
  };

  // Filter and search inquiries
  const filteredInquiries = inquiries.filter(inquiry => {
    const matchesSearch = inquiry.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter !== 'all') {
      return matchesSearch && inquiry.status === filter;
    }
    
    return matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'new': return <FiAlertCircle className="text-blue-600" size={18} />;
      case 'in_progress': return <FiClock className="text-yellow-600" size={18} />;
      case 'resolved': return <FiCheckCircle className="text-green-600" size={18} />;
      default: return <FiFileText className="text-gray-600" size={18} />;
    }
  };

  const getSubjectIcon = (subject) => {
    const subjectLower = subject.toLowerCase();
    if (subjectLower.includes('course') || subjectLower.includes('registration')) {
      return <FiBook className="text-purple-600" size={18} />;
    } else if (subjectLower.includes('scholarship') || subjectLower.includes('tuition') || subjectLower.includes('fee')) {
      return <FiDollarSign className="text-green-600" size={18} />;
    } else if (subjectLower.includes('dormitory') || subjectLower.includes('accommodation') || subjectLower.includes('room')) {
      return <FiHome className="text-orange-600" size={18} />;
    } else if (subjectLower.includes('study abroad') || subjectLower.includes('international')) {
      return <FiGlobe className="text-blue-600" size={18} />;
    } else if (subjectLower.includes('transcript') || subjectLower.includes('credit')) {
      return <FiAward className="text-red-600" size={18} />;
    } else {
      return <FiFileText className="text-gray-600" size={18} />;
    }
  };

  const statusCounts = {
    all: inquiries.length,
    new: inquiries.filter(i => i.status === 'new').length,
    in_progress: inquiries.filter(i => i.status === 'in_progress').length,
    resolved: inquiries.filter(i => i.status === 'resolved').length
  };

  // Function to split full name into first and last name
  const getFirstName = (fullName) => {
    return fullName ? fullName.split(' ')[0] : 'N/A';
  };

  const getLastName = (fullName) => {
    if (!fullName) return 'N/A';
    const parts = fullName.split(' ');
    return parts.length > 1 ? parts.slice(1).join(' ') : '';
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold text-gray-900">Inquiry Management</h1>
            <p className="text-gray-600 mt-1">Manage student and parent inquiries</p>
          </motion.div>
          <div className="w-32 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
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
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-xl">
                <FiMessageSquare className="text-blue-600" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Student Inquiries</h1>
                <p className="text-gray-600 mt-2">Manage and respond to student and parent messages</p>
              </div>
            </div>
            {useDummyData && (
              <div className="mt-3 px-3 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm inline-flex items-center">
                <FiAlertCircle className="mr-2" size={16} />
                Using demo data - {inquiries.length} sample inquiries loaded
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setInquiries(dummyInquiries);
                setUseDummyData(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm flex items-center space-x-2"
            >
              <FiRefreshCw size={16} />
              <span>Load Demo Data</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-200 disabled:opacity-50"
            >
              <FiRefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
            </motion.button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <div className="relative max-w-md">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search inquiries by subject, message, name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex space-x-1 bg-gray-100 rounded-xl p-1 w-fit"
          >
            {[
              { key: 'all', label: 'All Inquiries', icon: FiMessageSquare },
              { key: 'new', label: 'New', icon: FiAlertCircle },
              { key: 'in_progress', label: 'In Progress', icon: FiClock },
              { key: 'resolved', label: 'Resolved', icon: FiCheckCircle }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                  filter === tab.key
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  filter === tab.key ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-600'
                }`}>
                  {statusCounts[tab.key]}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Inquiries Table */}
      <AnimatePresence mode="wait">
        {filteredInquiries.length > 0 ? (
          <motion.div
            key="inquiries-table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      S.No
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      First name *
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last name *
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email address *
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Subject *
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Enquiry *
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredInquiries.map((inquiry, index) => (
                    <motion.tr
                      key={inquiry.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center space-x-2">
                          {getSubjectIcon(inquiry.subject)}
                          <span>Inquiry</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center space-x-2">
                          <FiUser size={14} className="text-gray-400" />
                          <span>{getFirstName(inquiry.name)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {getLastName(inquiry.name)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center space-x-1">
                          <FiMail size={14} className="text-gray-400" />
                          <span>{inquiry.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                        <div className="truncate" title={inquiry.subject}>
                          {inquiry.subject}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-md">
                        <div className="truncate" title={inquiry.message}>
                          {inquiry.message}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(inquiry.status)}
                          <select
                            value={inquiry.status}
                            onChange={(e) => handleStatusUpdate(inquiry.id, e.target.value)}
                            className={`text-xs border-0 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${getStatusColor(inquiry.status)}`}
                          >
                            <option value="new">New</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <FiCalendar size={14} className="text-gray-400" />
                          <span>{new Date(inquiry.created_at).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedInquiry(inquiry)}
                            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200"
                            title="View Details"
                          >
                            <FiEye size={16} />
                          </motion.button>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDeleteInquiry(inquiry.id)}
                            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                            title="Delete Inquiry"
                          >
                            <FiTrash2 size={16} />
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
              <FiMessageSquare className="text-4xl text-blue-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {searchTerm || filter !== 'all' ? 'No Inquiries Found' : 'No Inquiries Yet'}
            </h3>
            
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your search or filter to find more inquiries.'
                : 'All student and parent inquiries will appear here for you to manage and respond to.'
              }
            </p>

            <div className="space-x-4">
              {(searchTerm || filter !== 'all') && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => {
                    setSearchTerm('');
                    setFilter('all');
                  }}
                  className="px-6 py-3 text-blue-600 hover:text-blue-700 font-medium border border-blue-600 rounded-xl hover:bg-blue-50 transition-colors flex items-center space-x-2"
                >
                  <FiX size={16} />
                  <span>Clear filters</span>
                </motion.button>
              )}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  setInquiries(dummyInquiries);
                  setUseDummyData(true);
                  setSearchTerm('');
                  setFilter('all');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <FiRefreshCw size={16} />
                <span>Load Demo Data</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inquiry Detail Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedInquiry(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-xl">
                      {getSubjectIcon(selectedInquiry.subject)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Inquiry Details</h2>
                      <p className="text-gray-600 mt-1">Review and manage this inquiry</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedInquiry(null)}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
                  >
                    <FiX size={24} />
                  </motion.button>
                </div>

                <div className="space-y-6">
                  {/* Status and Actions */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(selectedInquiry.status)}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedInquiry.status)}`}>
                        {selectedInquiry.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <select
                        value={selectedInquiry.status}
                        onChange={(e) => {
                          handleStatusUpdate(selectedInquiry.id, e.target.value);
                          setSelectedInquiry({...selectedInquiry, status: e.target.value});
                        }}
                        className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center space-x-2"
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium text-sm hover:bg-red-700 transition-colors flex items-center space-x-2"
                      >
                        <FiTrash2 size={16} />
                        <span>Delete</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                        <FiFileText size={16} />
                        <span>Subject *</span>
                      </label>
                      <p className="text-gray-900 text-lg font-medium">{selectedInquiry.subject}</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                        <FiCalendar size={16} />
                        <span>Received</span>
                      </label>
                      <p className="text-gray-900">
                        {new Date(selectedInquiry.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                        <FiUser size={16} />
                        <span>First name *</span>
                      </label>
                      <p className="text-gray-900">
                        {getFirstName(selectedInquiry.name)}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                        <FiUser size={16} />
                        <span>Last name *</span>
                      </label>
                      <p className="text-gray-900">
                        {getLastName(selectedInquiry.name)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                      <FiMail size={16} />
                      <span>Email address *</span>
                    </label>
                    <p className="text-gray-900">{selectedInquiry.email}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                      <FiMessageSquare size={16} />
                      <span>Enquiry Message *</span>
                    </label>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                        {selectedInquiry.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedInquiry(null)}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200 flex items-center space-x-2"
                    >
                      <FiX size={16} />
                      <span>Close</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InquiryList;