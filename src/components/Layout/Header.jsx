import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../components/contexts/AuthContext';
import { 
  FiBell, 
  FiUser, 
  FiLogOut, 
  FiSettings, 
  FiChevronDown, 
  FiSearch,
  FiPlus,
  FiVideo,
  FiImage,
  FiCalendar,
  FiMessageSquare,
  FiMenu,
  FiX,
  FiHome,
  FiUsers,
  FiFileText,
  FiBarChart2
} from 'react-icons/fi';

const Header = () => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const notifications = [
    { 
      id: 1, 
      message: 'New inquiry from John Doe', 
      time: '5 min ago', 
      read: false,
      type: 'inquiry',
      icon: FiMessageSquare
    },
    { 
      id: 2, 
      message: 'Event "Science Fair" starts tomorrow', 
      time: '1 hour ago', 
      read: false,
      type: 'event',
      icon: FiCalendar
    },
    { 
      id: 3, 
      message: 'Video upload completed', 
      time: '2 hours ago', 
      read: true,
      type: 'media',
      icon: FiVideo
    }
  ];

  const quickActions = [
    {
      name: 'Create Event',
      icon: FiPlus,
      description: 'Schedule new school event',
      color: 'blue',
      href: '/admin/events?new=true'
    },
    {
      name: 'Upload Media',
      icon: FiVideo,
      description: 'Add videos or images',
      color: 'green',
      href: '/admin/videos?upload=true'
    },
    {
      name: 'Manage Gallery',
      icon: FiImage,
      description: 'Organize photos',
      color: 'purple',
      href: '/admin/gallery'
    },
    {
      name: 'View Inquiries',
      icon: FiMessageSquare,
      description: 'Check student messages',
      color: 'orange',
      href: '/admin/inquiries'
    }
  ];

  const mobileMenuItems = [
    { name: 'Dashboard', icon: FiHome, href: '/admin' },
    { name: 'Students', icon: FiUsers, href: '/admin/students' },
    { name: 'Events', icon: FiCalendar, href: '/admin/events' },
    { name: 'Media', icon: FiVideo, href: '/admin/media' },
    { name: 'Reports', icon: FiBarChart2, href: '/admin/reports' },
    { name: 'Documents', icon: FiFileText, href: '/admin/documents' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserMenu(false);
        setShowNotifications(false);
        setShowQuickActions(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && 
          !event.target.closest('button[aria-label="Toggle mobile menu"]')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
        setIsSearchExpanded(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Close search on mobile after submission
    if (window.innerWidth < 768) {
      setIsSearchExpanded(false);
    }
  };

  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'A';
  };

  return (
    <>
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl border-b border-slate-700' 
            : 'bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Section - Logo & Mobile Menu */}
            <div className="flex items-center space-x-3 md:space-x-4 flex-1">
              {/* Logo for Mobile & Tablet */}
              <div className="flex items-center lg:hidden">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center mr-2">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-white font-bold text-lg hidden sm:block">School Admin</span>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle mobile menu"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isMobileMenuOpen ? 'close' : 'menu'}
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Search Bar - Desktop & Expanded Mobile */}
              <motion.div 
                className={`relative ${
                  isSearchExpanded 
                    ? 'absolute left-0 right-0 mx-3 top-16 z-50' 
                    : 'hidden md:block flex-1 max-w-md'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search events, media, inquiries..."
                      className={`w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                        isSearchExpanded 
                          ? 'rounded-lg shadow-2xl' 
                          : 'rounded-xl'
                      }`}
                      onBlur={() => {
                        if (window.innerWidth < 768 && searchQuery === '') {
                          setTimeout(() => setIsSearchExpanded(false), 100);
                        }
                      }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-white transition-colors"
                    >
                      <FiSearch size={16} />
                    </motion.button>
                  </div>
                </form>
              </motion.div>

              {/* Mobile Search Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200"
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                aria-label="Search"
              >
                <FiSearch size={20} />
              </motion.button>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-2 sm:space-x-3" ref={dropdownRef}>
              {/* Quick Actions Button - Hidden on small mobile */}
              <motion.div 
                className="relative hidden sm:block"
                whileHover={{ scale: 1.05 }}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowQuickActions(!showQuickActions)}
                  className="p-2.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-xl transition-all duration-200 border border-slate-600 hover:border-slate-500"
                  aria-label="Quick actions"
                >
                  <FiPlus size={20} />
                </motion.button>

                {/* Quick Actions Dropdown */}
                <AnimatePresence>
                  {showQuickActions && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-72 sm:w-80 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-slate-700">
                        <h3 className="text-white font-semibold text-lg">Quick Actions</h3>
                        <p className="text-slate-400 text-sm">Common tasks and shortcuts</p>
                      </div>
                      <div className="p-2">
                        {quickActions.map((action, index) => (
                          <motion.a
                            key={action.name}
                            href={action.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className={`flex items-center p-3 rounded-xl mb-2 last:mb-0 transition-all duration-200 ${
                              action.color === 'blue' ? 'bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 hover:text-blue-200 border border-blue-500/20' :
                              action.color === 'green' ? 'bg-green-500/10 text-green-300 hover:bg-green-500/20 hover:text-green-200 border border-green-500/20' :
                              action.color === 'purple' ? 'bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 border border-purple-500/20' :
                              'bg-orange-500/10 text-orange-300 hover:bg-orange-500/20 hover:text-orange-200 border border-orange-500/20'
                            }`}
                          >
                            <action.icon size={20} className="mr-3" />
                            <div className="flex-1">
                              <div className="font-medium text-sm">{action.name}</div>
                              <div className="text-xs text-slate-400">{action.description}</div>
                            </div>
                            <motion.div
                              whileHover={{ x: 3 }}
                              className="text-slate-400"
                            >
                              <FiChevronDown size={16} className="transform -rotate-90" />
                            </motion.div>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Notifications */}
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-xl transition-all duration-200 border border-slate-600 hover:border-slate-500"
                  aria-label="Notifications"
                >
                  <FiBell size={20} />
                  {unreadNotifications > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
                    >
                      {unreadNotifications}
                    </motion.span>
                  )}
                </motion.button>

                {/* Notifications Dropdown */}
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden z-50"
                    >
                      <div className="p-4 border-b border-slate-700">
                        <div className="flex items-center justify-between">
                          <h3 className="text-white font-semibold text-lg">Notifications</h3>
                          <span className="text-slate-400 text-sm">{unreadNotifications} unread</span>
                        </div>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.map((notification, index) => (
                          <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className={`flex items-start p-4 border-b border-slate-700 last:border-b-0 transition-all duration-200 ${
                              !notification.read ? 'bg-blue-500/10' : 'hover:bg-slate-700/50'
                            }`}
                          >
                            <div className={`p-2 rounded-lg ${
                              !notification.read ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-700 text-slate-300'
                            }`}>
                              <notification.icon size={16} />
                            </div>
                            <div className="ml-3 flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{notification.message}</p>
                              <p className="text-slate-400 text-xs mt-1">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full ml-2"
                              />
                            )}
                          </motion.div>
                        ))}
                      </div>
                      <div className="p-3 border-t border-slate-700">
                        <button className="w-full text-center text-slate-400 hover:text-white text-sm font-medium py-2 transition-colors">
                          View All Notifications
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* User Menu */}
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 sm:space-x-3 p-1.5 sm:p-2 rounded-xl hover:bg-slate-700 transition-all duration-200 border border-transparent hover:border-slate-600"
                  aria-label="User menu"
                >
                  <div className="relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xs sm:text-sm">
                        {getInitials(user?.username)}
                      </span>
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-400 border-2 border-slate-900 rounded-full"
                    />
                  </div>
                  
                  <div className="text-left hidden lg:block">
                    <div className="text-sm font-medium text-white">{user?.username || 'Administrator'}</div>
                    <div className="text-xs text-slate-400">School Admin</div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: showUserMenu ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="hidden sm:block"
                  >
                    <FiChevronDown size={16} className="text-slate-400" />
                  </motion.div>
                </motion.button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 sm:w-64 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 py-2 z-50"
                    >
                      {/* User Info */}
                      <div className="px-4 py-3 border-b border-slate-700">
                        <div className="text-white font-medium truncate">{user?.username || 'Administrator'}</div>
                        <div className="text-slate-400 text-sm truncate">{user?.email || 'admin@school.edu'}</div>
                        <div className="flex items-center mt-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-2 h-2 bg-green-400 rounded-full mr-2"
                          />
                          <span className="text-green-400 text-xs">Online</span>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="py-1">
                        <button className="w-full flex items-center px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
                          <FiUser className="mr-3" size={16} />
                          Profile Settings
                        </button>
                        <button className="w-full flex items-center px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
                          <FiSettings className="mr-3" size={16} />
                          System Preferences
                        </button>
                      </div>

                      <div className="border-t border-slate-700 my-1" />
                      
                      <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
                      >
                        <FiLogOut className="mr-3" size={16} />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              ref={mobileMenuRef}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-64 sm:w-72 bg-slate-900 z-40 lg:hidden shadow-2xl border-r border-slate-700"
            >
              {/* Mobile menu header */}
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">S</span>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">School Admin</h2>
                    <p className="text-slate-400 text-sm">Dashboard</p>
                  </div>
                </div>
                
                {/* User info in mobile menu */}
                <div className="flex items-center p-3 bg-slate-800/50 rounded-xl">
                  <div className="relative mr-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {getInitials(user?.username)}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-slate-900 rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">{user?.username || 'Administrator'}</p>
                    <p className="text-slate-400 text-xs truncate">{user?.email || 'admin@school.edu'}</p>
                  </div>
                </div>
              </div>

              {/* Mobile menu navigation */}
              <div className="p-3">
                <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider px-3 mb-2">Navigation</h3>
                <nav className="space-y-1">
                  {mobileMenuItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center px-3 py-3 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon className="mr-3" size={18} />
                      <span className="font-medium">{item.name}</span>
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile quick actions */}
                <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider px-3 mt-6 mb-2">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-2 px-3">
                  {quickActions.slice(0, 4).map((action) => (
                    <a
                      key={action.name}
                      href={action.href}
                      className="flex flex-col items-center justify-center p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <action.icon className={`mb-2 ${
                        action.color === 'blue' ? 'text-blue-400' :
                        action.color === 'green' ? 'text-green-400' :
                        action.color === 'purple' ? 'text-purple-400' :
                        'text-orange-400'
                      }`} size={18} />
                      <span className="text-white text-xs text-center">{action.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile menu footer */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                >
                  <FiLogOut className="mr-2" size={18} />
                  Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search overlay for mobile */}
      <AnimatePresence>
        {isSearchExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 z-30 md:hidden"
            onClick={() => setIsSearchExpanded(false)}
          />
        )}
      </AnimatePresence>

      {/* Backdrop for dropdowns */}
      <AnimatePresence>
        {(showUserMenu || showNotifications || showQuickActions) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30"
            onClick={() => {
              setShowUserMenu(false);
              setShowNotifications(false);
              setShowQuickActions(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;