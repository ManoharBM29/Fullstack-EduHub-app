import React, { useState, useEffect } from 'react';
import { Section, Course, Media, ContactMessage } from '../types';
import { apiService } from '../services/api';
import Editor from './Editor';
import ImageUploader from './ImageUploader';

interface AdminPanelProps {
  activeTab: string;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ activeTab }) => {
  const [sections, setSections] = useState<Section[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [media, setMedia] = useState<Media[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      setEditingItem(null);
      setShowForm(false);
      
      switch (activeTab) {
        case 'sections':
          const sectionsData = await apiService.getSections();
          setSections(sectionsData);
          break;
        case 'courses':
          const coursesData = await apiService.getCourses();
          setCourses(coursesData);
          break;
        case 'media':
          const mediaData = await apiService.getMedia();
          setMedia(mediaData);
          break;
        case 'messages':
          const messagesData = await apiService.getMessages();
          setMessages(messagesData);
          break;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
      switch (type) {
        case 'section':
          await apiService.deleteSection(id);
          break;
        case 'course':
          await apiService.deleteCourse(id);
          break;
        case 'media':
          await apiService.deleteMedia(id);
          break;
        case 'message':
          await apiService.deleteMessage(id);
          break;
      }
      loadData(); // Reload data
    } catch (err: any) {
      setError(err.message || 'Failed to delete item');
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
        <span className="ml-2">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex items-center">
            <div className="text-red-400 mr-2">❌</div>
            <div>
              <h3 className="text-sm font-medium text-red-800">Error loading data</h3>
              <p className="text-sm text-red-600 mt-1">{error}</p>
            </div>
          </div>
          <button
            onClick={loadData}
            className="mt-3 bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 capitalize">
          {activeTab === 'messages' ? 'Contact Messages' : activeTab}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={loadData}
            className="btn-secondary text-sm"
          >
            Refresh
          </button>
          {(activeTab === 'sections' || activeTab === 'courses' || activeTab === 'media') && (
            <button
              onClick={handleCreate}
              className="btn-primary text-sm"
            >
              Add New
            </button>
          )}
        </div>
      </div>

      {/* Sections Management */}
      {activeTab === 'sections' && (
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="bg-white border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{section.title || section.slug}</h3>
                  <p className="text-sm text-gray-600">Slug: {section.slug} | Order: {section.order}</p>
                  <p className="text-sm mt-1">{section.visible ? '✅ Visible' : '❌ Hidden'}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(section)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete('section', section.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Courses Management */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          {courses.map((course) => (
            <div key={course.id} className="bg-white border rounded-lg p-4">
              <div className="flex space-x-4">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-gray-600">{course.description}</p>
                  <div className="flex space-x-4 mt-2 text-sm text-gray-500">
                    <span>Category: {course.category}</span>
                    <span>Instructor: {course.instructorName}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(course)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete('course', course.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Media Management */}
      {activeTab === 'media' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {media.map((item) => (
            <div key={item.id} className="bg-white border rounded-lg p-4">
              <img
                src={item.url}
                alt={item.alt || 'Media item'}
                className="w-full h-32 object-cover rounded mb-2"
              />
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 truncate">
                  {item.alt || 'No description'}
                </span>
                <button
                  onClick={() => handleDelete('media', item.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Messages Management */}
      {activeTab === 'messages' && (
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="bg-white border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{message.name}</h3>
                  <p className="text-blue-600">{message.email}</p>
                  <p className="text-gray-600 mt-2">{message.message}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete('message', message.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {(activeTab === 'sections' && sections.length === 0) ||
       (activeTab === 'courses' && courses.length === 0) ||
       (activeTab === 'media' && media.length === 0) ||
       (activeTab === 'messages' && messages.length === 0) ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">
            {activeTab === 'sections' && '📄'}
            {activeTab === 'courses' && '🎓'}
            {activeTab === 'media' && '🖼️'}
            {activeTab === 'messages' && '✉️'}
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No {activeTab} found
          </h3>
          <p className="text-gray-600">
            {activeTab === 'messages' 
              ? 'No contact messages have been submitted yet.'
              : `No ${activeTab} have been created yet.`
            }
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default AdminPanel;