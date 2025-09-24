import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { apiService } from '../services/api';
import { Course } from '../types';

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (courses.length > 0) {
      filterCourses();
    }
  }, [courses, selectedCategory, searchTerm]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('⏳ Loading courses from API...');
      
      const siteData = await apiService.getSiteData();
      console.log('✅ API Response received');
      
      if (siteData && siteData.courses && Array.isArray(siteData.courses)) {
        const allCourses = siteData.courses;
        console.log('📊 Courses loaded:', allCourses.length);
        
        setCourses(allCourses);
        setFilteredCourses(allCourses);
        
        const uniqueCategories = [...new Set(allCourses.map(course => course.category))];
        setCategories(uniqueCategories);
        console.log('🏷️ Categories:', uniqueCategories);
      } else {
        setError('No courses data received from server');
      }
    } catch (error) {
      console.error('❌ Failed to load courses:', error);
      setError('Failed to load courses. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const testBackendConnection = async () => {
    console.log('🧪 Testing direct backend connection...');
    try {
      const response = await fetch('http://localhost:3001/api/public/site');
      const data = await response.json();
      console.log('✅ Direct fetch successful:', data.courses?.length, 'courses');
      
      if (data.courses && data.courses.length > 0) {
        setCourses(data.courses);
        setFilteredCourses(data.courses);
      }
    } catch (error) {
      console.error('❌ Direct fetch failed:', error);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => 
        course.category && course.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(course => {
        const titleMatch = course.title?.toLowerCase().includes(term);
        const descMatch = course.description?.toLowerCase().includes(term);
        const instructorMatch = course.instructorName?.toLowerCase().includes(term);
        const categoryMatch = course.category?.toLowerCase().includes(term);
        
        return titleMatch || descMatch || instructorMatch || categoryMatch;
      });
    }

    console.log('🔍 Search Results:', {
      searchTerm,
      selectedCategory,
      total: courses.length,
      found: filtered.length
    });

    setFilteredCourses(filtered);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Error Loading Courses</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500 mb-6">Make sure the backend server is running on port 3001</p>
          <div className="space-x-4">
            <button onClick={loadCourses} className="bg-blue-500 text-white px-6 py-2 rounded-lg">
              Try Again
            </button>
            <button onClick={testBackendConnection} className="bg-green-500 text-white px-6 py-2 rounded-lg">
              Test Backend Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Debug Buttons */}
        <div className="fixed top-4 right-4 space-x-2 z-50">
          <button onClick={testBackendConnection} className="bg-red-500 text-white px-3 py-1 rounded text-xs">
            Test Backend
          </button>
          <button onClick={loadCourses} className="bg-green-500 text-white px-3 py-1 rounded text-xs">
            Refresh Data
          </button>
        </div>

        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-white mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1497636577773-f1231844b336?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)'}}></div>
          <div className="relative text-center">
            <h1 className="text-4xl font-bold mb-4">Explore Our Courses</h1>
            <p className="text-xl opacity-90">Discover comprehensive courses designed to help you achieve your learning goals.</p>
          </div>
        </div>

        {/* Manual Refresh */}
        <div className="text-center mb-6">
          <button onClick={loadCourses} className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600">
            🔄 Refresh Courses Data
          </button>
          <p className="text-sm text-gray-600 mt-2">Loaded {courses.length} courses</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Search courses... (try: AI, Web, Data, Security, Mobile)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex flex-wrap gap-4 items-center">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {(selectedCategory !== 'all' || searchTerm) && (
                <button onClick={clearFilters} className="text-gray-600 hover:text-gray-800 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedCategory !== 'all' 
                ? `No courses match your search.`
                : 'No courses available.'
              }
            </p>
            <button onClick={clearFilters} className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
              Show All Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;