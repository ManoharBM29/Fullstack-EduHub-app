import React from 'react';
import { Section } from '../types';

interface SectionRendererProps {
  section: Section;
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section }) => {
  const renderContent = () => {
    if (section.slug === 'hero') {
      return (
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
      );
    }
    
    return (
      <div 
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: section.content }}
      />
    );
  };

  if (!section.visible) return null;

  return (
    <section className={`py-12 ${section.slug === 'hero' ? 'bg-gradient-to-br from-primary-50 to-blue-100' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {section.slug !== 'hero' && section.title && (
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {section.title}
          </h2>
        )}
        {renderContent()}
      </div>
    </section>
  );
};

export default SectionRenderer;