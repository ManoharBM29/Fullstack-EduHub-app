import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Section } from '../types';

const About: React.FC = () => {
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAboutContent();
  }, []);

  const loadAboutContent = async () => {
    try {
      const siteData = await apiService.getSiteData();
      // Filter sections that might be relevant for About page
      const aboutSections = siteData.sections.filter(section => 
        section.slug.includes('about') || section.slug.includes('mission') || section.slug.includes('team')
      );
      setSections(aboutSections.filter(s => s.visible).sort((a, b) => a.order - b.order));
    } catch (error) {
      console.error('Failed to load about content:', error);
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

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Default About Content if no sections found */}
        {sections.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About EduHub</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-600 mb-6">
                EduHub is a leading educational platform dedicated to providing high-quality learning 
                experiences to students worldwide. Our mission is to make education accessible, engaging, 
                and effective for everyone.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                We believe that education should be available to anyone, anywhere. Through innovative 
                technology and expert instruction, we're breaking down barriers to learning and 
                empowering individuals to achieve their full potential.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Team</h2>
              <p className="text-gray-600 mb-6">
                Our team consists of experienced educators, industry professionals, and technology 
                experts who are passionate about transforming education. We work together to create 
                courses that are both academically rigorous and practically relevant.
              </p>

              <div className="bg-primary-50 p-6 rounded-lg mt-8">
                <h3 className="text-xl font-semibold text-primary-900 mb-3">Why Choose EduHub?</h3>
                <ul className="list-disc list-inside space-y-2 text-primary-800">
                  <li>Expert instructors with real-world experience</li>
                  <li>Flexible learning schedules</li>
                  <li>Hands-on projects and assignments</li>
                  <li>Community support and networking</li>
                  <li>Career-focused curriculum</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          sections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg shadow-lg p-8 mb-8">
              {section.title && (
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{section.title}</h2>
              )}
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default About;