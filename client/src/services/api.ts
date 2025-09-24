import { Section, Course, Media, ContactMessage, SiteData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Check if backend is available
export const isBackendAvailable = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, { 
      method: 'GET',
      timeout: 5000, // 5 second timeout
    });
    return response.ok;
  } catch (error) {
    console.warn('Backend not available, using localStorage fallback');
    return false;
  }
};

// LocalStorage fallback functions
const localStorageFallback = {
  getSections: (): Section[] => {
    const stored = localStorage.getItem('eduhub_sections');
    return stored ? JSON.parse(stored) : [];
  },

  setSections: (sections: Section[]): void => {
    localStorage.setItem('eduhub_sections', JSON.stringify(sections));
  },

  getCourses: (): Course[] => {
    const stored = localStorage.getItem('eduhub_courses');
    return stored ? JSON.parse(stored) : [];
  },

  setCourses: (courses: Course[]): void => {
    localStorage.setItem('eduhub_courses', JSON.stringify(courses));
  },

  getMedia: (): Media[] => {
    const stored = localStorage.getItem('eduhub_media');
    return stored ? JSON.parse(stored) : [];
  },

  setMedia: (media: Media[]): void => {
    localStorage.setItem('eduhub_media', JSON.stringify(media));
  },

  getMessages: (): ContactMessage[] => {
    const stored = localStorage.getItem('eduhub_messages');
    return stored ? JSON.parse(stored) : [];
  },

  addMessage: (message: Omit<ContactMessage, 'id' | 'createdAt'>): void => {
    const messages = localStorageFallback.getMessages();
    const newMessage: ContactMessage = {
      ...message,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('eduhub_messages', JSON.stringify([...messages, newMessage]));
  }
};

// API service with fallback
export const apiService = {
  // Public endpoints
  async getSiteData(): Promise<SiteData> {
  console.log('Fetching site data from:', `${API_BASE_URL}/public/site`);
  
  // First try backend
  try {
    const response = await fetch(`${API_BASE_URL}/public/site`);
    console.log('Backend response status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('Backend data received:', data);
      
      // Store in localStorage for fallback
      if (data.sections) {
        localStorage.setItem('eduhub_sections', JSON.stringify(data.sections));
      }
      if (data.courses) {
        localStorage.setItem('eduhub_courses', JSON.stringify(data.courses));
      }
      
      return data;
    } else {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (error) {
    console.warn('Backend unavailable, using localStorage fallback:', error);
    
    // Fallback to localStorage
    const sections = localStorageFallback.getSections();
    const courses = localStorageFallback.getCourses();
    
    console.log('Fallback data - Sections:', sections.length, 'Courses:', courses.length);
    
    return {
      sections: sections,
      courses: courses
    };
  }
},

  async getCourse(slug: string): Promise<Course | null> {
    if (!(await isBackendAvailable())) {
      const courses = localStorageFallback.getCourses();
      return courses.find(course => course.slug === slug) || null;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/public/courses/${slug}`);
      if (!response.ok) throw new Error('Failed to fetch course');
      return await response.json();
    } catch (error) {
      const courses = localStorageFallback.getCourses();
      return courses.find(course => course.slug === slug) || null;
    }
  },

  async submitContact(message: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<boolean> {
    if (!(await isBackendAvailable())) {
      localStorageFallback.addMessage(message);
      return true;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/public/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      });
      return response.ok;
    } catch (error) {
      localStorageFallback.addMessage(message);
      return true;
    }
  },

  // Admin endpoints
  async adminRequest(endpoint: string, options: RequestInit = {}) {
    const apiKey = localStorage.getItem('eduhub_api_key');
    
    if (!apiKey) {
      throw new Error('No API key found. Please login again.');
    }

    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      ...options.headers,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/admin${endpoint}`, {
        ...options,
        headers,
      });

      if (response.status === 401) {
        localStorage.removeItem('eduhub_api_key');
        throw new Error('Invalid API key. Please login again.');
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // For DELETE requests that might not return content
      if (response.status === 204) {
        return { success: true };
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      } else {
        return { success: true };
      }
    } catch (error) {
      console.error('Admin request failed:', error);
      throw error;
    }
  },

  // Admin CRUD operations
  getSections: () => apiService.adminRequest('/sections'),
  createSection: (data: Omit<Section, 'id' | 'createdAt'>) => 
    apiService.adminRequest('/sections', { method: 'POST', body: JSON.stringify(data) }),
  updateSection: (id: string, data: Partial<Section>) => 
    apiService.adminRequest(`/sections/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteSection: (id: string) => 
    apiService.adminRequest(`/sections/${id}`, { method: 'DELETE' }),

  getCourses: () => apiService.adminRequest('/courses'),
  createCourse: (data: Omit<Course, 'id' | 'createdAt'>) => 
    apiService.adminRequest('/courses', { method: 'POST', body: JSON.stringify(data) }),
  updateCourse: (id: string, data: Partial<Course>) => 
    apiService.adminRequest(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCourse: (id: string) => 
    apiService.adminRequest(`/courses/${id}`, { method: 'DELETE' }),

  getMedia: () => apiService.adminRequest('/media'),
  createMedia: (data: Omit<Media, 'id' | 'createdAt' | 'type'>) => 
    apiService.adminRequest('/media', { method: 'POST', body: JSON.stringify(data) }),
  deleteMedia: (id: string) => 
    apiService.adminRequest(`/media/${id}`, { method: 'DELETE' }),

  getMessages: () => apiService.adminRequest('/messages'),
  deleteMessage: (id: string) => 
    apiService.adminRequest(`/messages/${id}`, { method: 'DELETE' })
};