import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, 
  FiCalendar, 
  FiVideo, 
  FiImage, 
  FiMessageSquare,
  FiSettings,
  FiChevronRight
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: FiHome },
    { name: 'Events', href: '/admin/events', icon: FiCalendar },
    { name: 'Videos', href: '/admin/videos', icon: FiVideo },
    { name: 'Gallery', href: '/admin/gallery', icon: FiImage },
    { name: 'Inquiries', href: '/admin/inquiries', icon: FiMessageSquare },
    { name: 'Settings', href: '/admin/settings', icon: FiSettings },
  ];

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="bg-gradient-to-b from-gray-900 to-gray-800 w-64 min-h-screen p-6"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white">School LMS</h1>
        <p className="text-gray-400 text-sm">Administration Panel</p>
      </motion.div>

      <nav className="space-y-2">
        {navigation.map((item, index) => {
          const isActive = location.pathname === item.href;
          return (
            <motion.div
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                <div className="flex items-center">
                  <item.icon 
                    size={20} 
                    className={`mr-3 transition-transform duration-200 ${
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    }`} 
                  />
                  {item.name}
                </div>
                
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                    >
                      <FiChevronRight size={16} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </NavLink>
            </motion.div>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-6 left-6 right-6"
      >
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="text-white text-sm font-medium mb-1">System Status</div>
          <div className="flex items-center text-green-400 text-xs">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            All Systems Operational
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;