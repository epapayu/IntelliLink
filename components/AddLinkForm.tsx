import React, { useState } from 'react';
import Spinner from './Spinner';

interface AddLinkFormProps {
  onAddLink: (url: string) => void;
  isLoading: boolean;
}

const AddLinkForm: React.FC<AddLinkFormProps> = ({ onAddLink, isLoading }) => {
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const isValidUrl = (urlString: string) => {
    if (!urlString) return false;
    try {
      const parsedUrl = new URL(urlString);
      return ['http:', 'https:'].includes(parsedUrl.protocol);
    } catch (e) {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      setUrlError('Please enter a valid URL, including http:// or https://');
      return;
    }
    onAddLink(url);
    setUrl('');
    setUrlError('');
  };

  return (
    <div className="rounded-lg bg-surface p-6 shadow-md">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Add a New Link</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700">
            Link URL
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (urlError) setUrlError('');
            }}
            placeholder="https://example.com/article"
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
            required
          />
          {urlError && <p className="mt-1 text-sm text-red-600">{urlError}</p>}
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-primary/50 transition-colors"
          >
            {isLoading ? (
              <>
                <Spinner />
                Processing...
              </>
            ) : (
              'Save & Summarize'
            )}
          </button>
        </div>
      </form>
       <p className="mt-4 text-xs text-gray-500 text-center">
        LinkSavvy AI will automatically fetch and analyze the article content from the URL.
      </p>
    </div>
  );
};

export default AddLinkForm;