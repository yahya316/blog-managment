'use client';
import { useEffect, useState } from 'react';
import { FaExternalLinkAlt, FaGithub, FaLightbulb, FaPlusCircle } from 'react-icons/fa';

export default function ResourcesPage() {
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const url = filter === 'all'
      ? '/api/submissions?status=approved&type=resource,community_project,suggestion'
      : `/api/submissions?status=approved&type=${filter}`;
    
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Fetch failed');
        return res.json();
      })
      .then(setSubmissions)
      .catch((err) => {
        console.error('Fetch submissions error:', err);
        setError('Failed to fetch submissions');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [filter]);

  const renderSubmission = (submission) => {
    const CardContent = ({ children }) => (
      <div className="bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] rounded-2xl p-6 flex flex-col justify-between h-full transition-shadow duration-300 hover:shadow-xl group">
        {children}
      </div>
    );

    const getIconAndLink = (submission) => {
      switch (submission.type) {
        case 'resource':
          return (
            <a href={submission.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--accent)] text-sm font-medium hover:underline">
              Visit Resource <FaExternalLinkAlt className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </a>
          );
        case 'community_project':
          return submission.links && submission.links.length > 0 ? (
            <a href={submission.links[0]} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--accent)] text-sm font-medium hover:underline">
              View Project <FaGithub className="w-4 h-4" />
            </a>
          ) : null;
        case 'suggestion':
          return (
            <div className="flex items-center gap-2 text-[var(--accent)] opacity-80">
              <FaLightbulb className="w-4 h-4" />
              <span>Suggestion</span>
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <CardContent>
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-2">
            {submission.title || 'Untitled'}
          </h3>
          <p className="text-sm text-[var(--text)] opacity-80 line-clamp-3 mb-4">
            {submission.description || submission.content || 'No description provided.'}
          </p>
        </div>
        <div className="pt-4 border-t border-[var(--card-border)] flex justify-between items-center">
          <span className="text-xs text-[var(--text)] opacity-60">
            {submission.type === 'resource' ? submission.category || 'General' : `By ${submission.userId?.name || 'Guest'}`}
          </span>
          {getIconAndLink(submission)}
        </div>
      </CardContent>
    );
  };

  const skeletonCards = Array.from({ length: 6 }).map((_, index) => (
    <div key={index} className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-2xl p-6 h-48 animate-pulse">
      <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-4"></div>
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>
  ));

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 min-h-screen">
      <div className="text-center py-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--text)]">
          Community Resources 🚀
        </h1>
        <p className="text-lg text-[var(--text)] opacity-80 mt-3 max-w-2xl mx-auto">
          Explore a curated collection of resources, projects, and suggestions contributed by our amazing community members.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'all' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] hover:bg-[var(--card-border)]'}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('resource')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'resource' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] hover:bg-[var(--card-border)]'}`}
        >
          Resources
        </button>
        <button
          onClick={() => setFilter('community_project')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'community_project' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] hover:bg-[var(--card-border)]'}`}
        >
          Projects
        </button>
        <button
          onClick={() => setFilter('suggestion')}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === 'suggestion' ? 'bg-[var(--accent)] text-white' : 'bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] hover:bg-[var(--card-border)]'}`}
        >
          Suggestions
        </button>
      </div>

      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          skeletonCards
        ) : submissions.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <FaPlusCircle className="text-6xl text-[var(--text)] opacity-40 mx-auto mb-4" />
            <p className="text-lg text-[var(--text)] opacity-60">
              No submissions found. Be the first to add one!
            </p>
          </div>
        ) : (
          submissions.map((submission) => (
            <div key={submission._id}>
              {renderSubmission(submission)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}