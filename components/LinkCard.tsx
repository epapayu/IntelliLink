
import React from 'react';
import { LinkItem } from '../types';
import Tag from './Tag';

interface LinkCardProps {
  link: LinkItem;
  onDelete: (id: string) => void;
}

const LinkCard: React.FC<LinkCardProps> = ({ link, onDelete }) => {
  return (
    <div className="transform transition-shadow duration-300 ease-in-out hover:shadow-xl bg-surface rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between">
            <div className='flex-1 pr-4'>
                <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg font-semibold text-primary hover:text-primary-dark truncate"
                >
                {link.url}
                </a>
                <p className="text-sm text-gray-500 mt-1">
                Saved on: {link.createdAt.toLocaleDateString()}
                </p>
            </div>
            <button
              onClick={() => onDelete(link.id)}
              className="p-1 text-gray-400 rounded-full hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              aria-label="Delete link"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
        </div>
        
        <p className="mt-4 text-gray-700">{link.summary}</p>
        
        {link.tags && link.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {link.tags.map((tag, index) => (
              <Tag key={index} text={tag} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkCard;
