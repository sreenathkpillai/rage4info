import { useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useContentStore } from '../store/contentStore';
import ContentDisplay from '../components/ContentDisplay';
import SearchBar from '../components/SearchBar';
import TabNavigation from '../components/TabNavigation';
import MobileTabNav from '../components/MobileTabNav';
import BackToTop from '../components/BackToTop';
import LoadingSpinner from '../components/LoadingSpinner';
import { useIsMobile } from '../hooks/useMediaQuery';

export default function CareRecipientPage() {
  const {
    content,
    loading,
    error,
    setCurrentPage,
    currentTabId
  } = useContentStore();

  const isMobile = useIsMobile();

  // Re-run once content is available so the saved tab is restored (and the
  // page/tab stay in sync on a hard refresh or direct link).
  useEffect(() => {
    setCurrentPage('carerecipient');
  }, [setCurrentPage, content]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (!content) return <div className="error-message">No content available</div>;

  const pageData = content.pages['carerecipient'];
  if (!pageData) return <div className="error-message">Care recipient content not found</div>;

  const currentTab = pageData.tabs.find(tab => tab.id === currentTabId);

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <Heart size={32} />
          <h1>{pageData.title || 'Rage4Info for People with Disabilities'}</h1>
        </div>
        <p className="page-description">
          {pageData.description || 'Information and support resources for individuals receiving care.'}
        </p>
      </div>

      <SearchBar />

      {isMobile ? (
        <MobileTabNav tabs={pageData.tabs} />
      ) : (
        <TabNavigation tabs={pageData.tabs} />
      )}

      {currentTab && (
        <div className="tab-content">
          <ContentDisplay sections={currentTab.sections} />
        </div>
      )}

      <BackToTop />
    </div>
  );
}