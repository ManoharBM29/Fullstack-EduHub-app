import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { Course } from '../types';

const CourseDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (slug) {
      loadCourse(slug);
    }
  }, [slug]);

  const loadCourse = async (courseSlug: string) => {
    try {
      const courseData = await apiService.getCourse(courseSlug);
      if (courseData) {
        setCourse(courseData);
      } else {
        setError('Course not found');
      }
    } catch (err) {
      setError('Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center min-h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-red-600 text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The requested course could not be found.'}</p>
          <Link to="/courses" className="btn-primary">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link to="/courses" className="text-primary-600 hover:text-primary-700">
            ← Back to Courses
          </Link>
        </nav>

        {/* Course Header */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <img
            src={course.imageUrl || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80'}
            alt={course.title}
            className="w-full h-64 object-cover"
          />
          
          <div className="p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  {course.category}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
                <p className="text-lg text-gray-600">{course.description}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 border-t border-gray-200 pt-6">
              <img
                src={course.instructorImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
                alt={course.instructorName}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900">{course.instructorName}</p>
                <p className="text-sm text-gray-600">Instructor</p>
              </div>
              <div className="ml-auto">
                <span className="text-sm text-gray-500">
                  Created: {new Date(course.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: course.content }}
          />
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary-500 to-blue-600 rounded-lg shadow-lg p-8 text-center mt-8">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Enroll?</h2>
          <p className="text-primary-100 mb-6 text-lg">
            Join thousands of students who have already started their learning journey with this course.
          </p>
          <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;