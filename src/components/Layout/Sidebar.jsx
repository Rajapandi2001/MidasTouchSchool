import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import favIcon from "../../assets/images/fav.png";
import { 
  FiHome, 
  FiCalendar, 
  FiVideo, 
  FiImage, 
  FiMessageSquare,
  FiChevronRight,
  FiChevronLeft,
  FiMenu,
  FiX,
  FiPlus,
  FiTrendingUp,
  FiUsers
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/admin/dashboard', 
      icon: FiHome,
      description: 'Overview & Analytics'
    },
    { 
      name: 'Events', 
      href: '/admin/events', 
      icon: FiCalendar,
      description: 'Manage School Events',
      badge: '3'
    },
    { 
      name: 'Videos', 
      href: '/admin/videos', 
      icon: FiVideo,
      description: 'Video Library',
      badge: '12'
    },
    { 
      name: 'Gallery', 
      href: '/admin/gallery', 
      icon: FiImage,
      description: 'Photo Gallery',
      badge: '24'
    },
    { 
      name: 'Inquiries', 
      href: '/admin/inquiries', 
      icon: FiMessageSquare,
      description: 'Student Inquiries',
      badge: '5'
    }
  ];

  const containerVariants = {
    collapsed: { width: isMobile ? 0 : 80, x: isMobile ? -320 : 0 },
    expanded: { width: isMobile ? 280 : 280, x: 0 }
  };

  const itemVariants = {
    collapsed: { opacity: isMobile ? 0 : 1, x: isMobile ? -20 : 0 },
    expanded: { opacity: 1, x: 0 }
  };

  const overlayVariants = {
    closed: { opacity: 0, pointerEvents: 'none' },
    open: { opacity: 1, pointerEvents: 'auto' }
  };

  const isActiveRoute = (href) => {
    return location.pathname === href || location.pathname.startsWith(href + '/');
  };

  const handleNavClick = () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const shouldShowContent = !isCollapsed || isMobile;

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        key="sidebar"
        initial={false}
        animate={isMobile ? (mobileOpen ? "expanded" : "collapsed") : (isCollapsed ? "collapsed" : "expanded")}
        variants={containerVariants}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={`fixed lg:relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen z-50 shadow-2xl border-r border-slate-700 ${
          isMobile ? (mobileOpen ? 'w-80' : 'w-0') : (isCollapsed ? 'w-20' : 'w-80')
        }`}
        onMouseEnter={() => !isMobile && setIsHovered(true)}
        onMouseLeave={() => !isMobile && setIsHovered(false)}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <motion.div 
            className="p-4 lg:p-6 border-b border-slate-700"
            layout
          >
            <div className="flex items-center justify-between">
              <AnimatePresence>
                {shouldShowContent && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center space-x-3"
                  >
                    {/* Logo Section */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center justify-center shadow-lg"
                    >
                      <img
                        src={favIcon}
                        alt="School CMS Logo"
                        className="w-10 h-10 lg:w-12 lg:h-12 object-contain rounded-2xl"
                      />
                    </motion.div>

                    {/* Text Section */}
                    <div>
                      <h1 className="text-lg lg:text-xl font-bold text-white">MIDAS<span className='text-amber-500'>TOUCH</span></h1>
                      <p className="text-slate-400 text-xs lg:text-sm">School of Excellence</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Desktop Collapse/Expand Buttons */}
              {!isMobile && (
                <>
                  {!isCollapsed && (
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 180 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsCollapsed(true)}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all duration-200"
                    >
                      <FiChevronLeft size={18} />
                    </motion.button>
                  )}

                  {isCollapsed && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsCollapsed(false)}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all duration-200"
                    >
                      <FiChevronRight size={18} />
                    </motion.button>
                  )}
                </>
              )}

              {/* Mobile Close Button */}
              {isMobile && mobileOpen && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all duration-200"
                >
                  <FiX size={20} />
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="flex-1 px-3 lg:px-4 py-4 lg:py-6 space-y-2 overflow-y-auto sidebar-scroll">
            {navigation.map((item, index) => {
              const isActive = isActiveRoute(item.href);

              return (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  initial="collapsed"
                  animate={shouldShowContent ? "expanded" : "collapsed"}
                  transition={{ delay: index * 0.05 }}
                >
                  <NavLink
                    to={item.href}
                    onClick={handleNavClick}
                    className={({ isActive }) =>
                      `group relative flex items-center p-3 rounded-2xl transition-all duration-300 overflow-hidden ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white shadow-lg shadow-blue-500/25 border border-blue-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-slate-700/50 hover:border-slate-600'
                      } border border-transparent`
                    }
                  >
                    {/* Animated Background */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}

                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`relative z-10 p-2 rounded-xl ${
                        isActive 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg' 
                          : 'bg-slate-700 group-hover:bg-slate-600'
                      }`}
                    >
                      <item.icon 
                        size={20} 
                        className={isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}
                      />
                    </motion.div>

                    {/* Text Content */}
                    <AnimatePresence>
                      {shouldShowContent && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="relative z-10 ml-3 flex-1 min-w-0"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{item.name}</span>
                            {item.badge && (
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="px-2 py-1 text-xs bg-red-500 text-white rounded-full min-w-[20px] text-center"
                              >
                                {item.badge}
                              </motion.span>
                            )}
                          </div>
                          <p className="text-slate-400 text-xs mt-1 truncate">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Active Indicator */}
                    {isActive && shouldShowContent && (
                      <motion.div
                        className="absolute right-3 w-2 h-2 bg-green-400 rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      />
                    )}

                    {/* Mobile Active Indicator (when collapsed) */}
                    {isActive && !shouldShowContent && (
                      <motion.div
                        className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-green-400 rounded-l"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      />
                    )}
                  </NavLink>
                </motion.div>
              );
            })}
          </nav>

          {/* Quick Actions - Only show on desktop when expanded */}
          <AnimatePresence>
            {!isMobile && !isCollapsed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="p-4 border-t border-slate-700"
              >
                <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center p-3 rounded-xl bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 hover:text-blue-200 transition-all duration-200 border border-blue-500/20"
                  >
                    <FiPlus size={16} className="mr-3" />
                    <span className="text-sm font-medium">New Event</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center p-3 rounded-xl bg-green-500/10 text-green-300 hover:bg-green-500/20 hover:text-green-200 transition-all duration-200 border border-green-500/20"
                  >
                    <FiVideo size={16} className="mr-3" />
                    <span className="text-sm font-medium">Upload Media</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* User Profile */}
          <motion.div 
            className="p-4 border-t border-slate-700"
            layout
          >
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <FiUsers className="text-white text-lg" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-slate-900 rounded-full"
                />
              </motion.div>

              <AnimatePresence>
                {shouldShowContent && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex-1 min-w-0"
                  >
                    <p className="text-white font-medium text-sm">Administrator</p>
                    <p className="text-slate-400 text-xs">School Management</p>
                    
                    {/* Online Status */}
                    <motion.div 
                      className="flex items-center mt-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 bg-green-400 rounded-full mr-2"
                      />
                      <span className="text-green-400 text-xs">Online</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Desktop Collapsed Tooltip */}
        <AnimatePresence>
          {!isMobile && isCollapsed && isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute left-full top-2 ml-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg shadow-xl z-50 border border-slate-700"
            >
              Expand Navigation
              <motion.div
                className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-slate-900"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Menu Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-700"
        onClick={toggleSidebar}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={mobileOpen ? 'close' : 'menu'}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </motion.div>
        </AnimatePresence>
      </motion.button>
    </>
  );
};

export default Sidebar;