import React, { useState } from 'react';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const Editor: React.FC<EditorProps> = ({ value, onChange, placeholder, label }) => {
  const [isPreview, setIsPreview] = useState(false);

  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}
      <div className="border border-gray-300 rounded-lg">
        <div className="flex border-b border-gray-300">
          <button
            type="button"
            onClick={() => setIsPreview(false)}
            className={`px-4 py-2 text-sm font-medium ${
              !isPreview
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setIsPreview(true)}
            className={`px-4 py-2 text-sm font-medium ${
              isPreview
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Preview
          </button>
        </div>
        
        <div className="p-4">
          {!isPreview ? (
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="w-full h-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          ) : (
            <div 
              className="prose prose-sm max-w-none h-64 overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: value }}
            />
          )}
        </div>
      </div>
      <p className="mt-1 text-sm text-gray-500">Supports HTML and Markdown formatting</p>
    </div>
  );
};

export default Editor;