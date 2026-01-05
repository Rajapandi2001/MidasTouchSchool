import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiCalendar, 
  FiVideo, 
  FiImage, 
  FiMessageSquare,
  FiUsers,
  FiBarChart3,
  FiPlus,
  FiTrendingUp,
  FiActivity
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import { eventsAPI, videosAPI, galleryAPI, inquiriesAPI } from '../../services/api';
import AnimatedCard from '../Common/AnimatedCard';
import AnimatedPage from '../Common/AnimatedPage';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    events: 0,
    videos: 0,
    gallery: 0,
    inquiries: 0,
    users: 1254 // Mock data
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsRes, videosRes, galleryRes, inquiriesRes] = await Promise.all([
        eventsAPI.getAll(),
        videosAPI.getAll(),
        galleryAPI.getAll(),
        inquiriesAPI.getAll()
      ]);

      setStats({
        events: eventsRes.data.events?.length || 0,
        videos: videosRes.data.videos?.length || 0,
        gallery: galleryRes.data.gallery?.length || 0,
        inquiries: inquiriesRes.data.inquiries?.length || 0,
        users: 1254
      });

      const activities = [
        ...(eventsRes.data.events || []).map(event => ({
          type: 'event',
          title: event.title,
          date: event.created_at,
          id: event.id,
          icon: FiCalendar
        })),
        ...(videosRes.data.videos || []).map(video => ({
          type: 'video',
          title: video.title,
          date: video.created_at,
          id: video.id,
          icon: FiVideo
        })),
        ...(galleryRes.data.gallery || []).map(image => ({
          type: 'gallery',
          title: image.title,
          date: image.created_at,
          id: image.id,
          icon: FiImage
        }))
      ]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 8);

      setRecentActivities(activities);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const QuickActionCard = ({ icon: Icon, title, description, action, color, onClick, to }) => (
    <AnimatedCard 
      className="p-6 hover:shadow-xl transition-all duration-300 border-l-4 cursor-pointer group"
      style={{ borderLeftColor: color }}
      onClick={onClick}
    >
      <Link to={to} className="block">
        <div className="flex items-start space-x-4">
          <div className={`p-3 rounded-xl bg-opacity-10 group-hover:scale-110 transition-transform duration-200 ${
            color === 'blue' ? 'bg-blue-100 text-blue-600' :
            color === 'green' ? 'bg-green-100 text-green-600' :
            color === 'purple' ? 'bg-purple-100 text-purple-600' :
            'bg-orange-100 text-orange-600'
          }`}>
            <Icon size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-gray-700 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{description}</p>
            <div className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
              {action} <FiPlus className="ml-1" size={14} />
            </div>
          </div>
        </div>
      </Link>
    </AnimatedCard>
  );

  const handleQuickAction = (route) => {
    navigate(route);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <AnimatedPage className="p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              delayChildren: 0.3,
              staggerChildren: 0.1
            }
          }
        }}
      >
        <StatsCard
          title="Total Events"
          value={stats.events}
          icon={FiCalendar}
          color="blue"
          trend={{ value: 12, isPositive: true }}
          onClick={() => navigate('/admin/events')}
        />
        <StatsCard
          title="Media Library"
          value={stats.videos + stats.gallery}
          icon={FiVideo}
          color="green"
          trend={{ value: 8, isPositive: true }}
          onClick={() => navigate('/admin/videos')}
        />
        <StatsCard
          title="Pending Inquiries"
          value={stats.inquiries}
          icon={FiMessageSquare}
          color="orange"
          trend={{ value: 3, isPositive: false }}
          onClick={() => navigate('/admin/inquiries')}
        />
        <StatsCard
          title="Active Users"
          value={stats.users}
          icon={FiUsers}
          color="purple"
          trend={{ value: 5, isPositive: true }}
        />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="xl:col-span-2">
          <AnimatedCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
              <Link to="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
                View All <FiPlus className="ml-1" size={14} />
              </Link>
            </div>
            <RecentActivity activities={recentActivities} />
          </AnimatedCard>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <AnimatedCard className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <QuickActionCard
                icon={FiCalendar}
                title="Manage Events"
                description="Create and manage school events"
                action="Manage"
                color="blue"
                to="/admin/events"
              />
              <QuickActionCard
                icon={FiVideo}
                title="Manage Videos"
                description="Upload and organize videos"
                action="Manage"
                color="green"
                to="/admin/videos"
              />
              <QuickActionCard
                icon={FiImage}
                title="Manage Gallery"
                description="Organize photo gallery"
                action="Manage"
                color="purple"
                to="/admin/gallery"
              />
              <QuickActionCard
                icon={FiMessageSquare}
                title="Manage Inquiries"
                description="Check student inquiries"
                action="Manage"
                color="orange"
                to="/admin/inquiries"
              />
            </div>
          </AnimatedCard>

          {/* System Status */}
          <AnimatedCard className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Storage</span>
                <span className="text-sm font-medium text-gray-900">65% used</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '65%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-blue-600 h-2 rounded-full"
                />
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-600">Performance</span>
                <span className="text-sm font-medium text-green-600">Optimal</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Uptime</span>
                <span className="text-sm font-medium text-gray-900">99.9%</span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.events}</div>
                  <div className="text-xs text-gray-500">Events</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.videos + stats.gallery}</div>
                  <div className="text-xs text-gray-500">Media</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.inquiries}</div>
                  <div className="text-xs text-gray-500">Inquiries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.users}</div>
                  <div className="text-xs text-gray-500">Users</div>
                </div>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default Dashboard;