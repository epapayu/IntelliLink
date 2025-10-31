import React, { useState, useCallback, useEffect } from 'react';
import { LinkItem } from '../types';
import { summarizeAndTagContent } from '../services/geminiService';
import { db, collection, addDoc, query, where, onSnapshot, doc, deleteDoc, serverTimestamp, orderBy, LINKS_COLLECTION, Timestamp, User } from '../services/firebase';
import Header from './Header';
import AddLinkForm from './AddLinkForm';
import LinkCard from './LinkCard';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingLinks, setIsFetchingLinks] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    setIsFetchingLinks(true);
    const q = query(
      collection(db, LINKS_COLLECTION),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const linksData: LinkItem[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        linksData.push({
          id: doc.id,
          url: data.url,
          summary: data.summary,
          tags: data.tags,
          createdAt: (data.createdAt as Timestamp)?.toDate() || new Date(),
        });
      });
      setLinks(linksData);
      setIsFetchingLinks(false);
    }, (err) => {
      console.error("Error fetching links:", err);
      setError("Failed to fetch your saved links.");
      setIsFetchingLinks(false);
    });

    return () => unsubscribe();
  }, [user]);


  const handleAddLink = useCallback(async (url: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const { summary, tags } = await summarizeAndTagContent(url);
      await addDoc(collection(db, LINKS_COLLECTION), {
        userId: user.uid,
        url,
        summary,
        tags,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const handleDeleteLink = useCallback(async (id: string) => {
    try {
        await deleteDoc(doc(db, LINKS_COLLECTION, id));
    } catch (e) {
        console.error("Error deleting link:", e);
        setError("Could not delete the link. Please try again.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
        <AddLinkForm onAddLink={handleAddLink} isLoading={isLoading} />
        {error && (
            <div className="mt-4 rounded-md bg-red-50 p-4">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Error</h3>
                        <div className="mt-2 text-sm text-red-700">
                            <p>{error}</p>
                        </div>
                    </div>
                </div>
            </div>
        )}
        <section className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Saved Links</h2>
            {isFetchingLinks ? (
                 <div className="text-center py-16 px-4">
                    <svg className="mx-auto h-8 w-8 text-gray-400 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-2 text-sm text-gray-500">Fetching your links...</p>
                </div>
            ) : links.length === 0 ? (
                 <div className="text-center py-16 px-4 border-2 border-dashed border-gray-300 rounded-lg">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-2.202-2.202l5.656-5.656a4 4 0 000-5.656l-4-4a4 4 0 00-5.656 5.656l1.101 1.102" />
                    </svg>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">No links saved yet</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a link above to get started.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {links.map((link) => (
                        <LinkCard key={link.id} link={link} onDelete={handleDeleteLink} />
                    ))}
                </div>
            )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;