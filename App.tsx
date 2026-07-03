
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { useAuth } from './contexts/AuthContext';
import { AccountProvider } from './contexts/AccountContext';
import { CampaignIdea, Channel } from './types';

// Import all the new page components
import BulkSmsPage from './components/BulkSmsPage';
import WhatsAppPage from './components/WhatsAppPage';
import RcsPage from './components/RcsPage';
import VoiceObdPage from './components/VoiceObdPage';
import EmailPage from './components/EmailPage';
import AiVoiceBotPage from './components/AiVoiceBotPage';
import CallCentrePage from './components/CallCentrePage';
import ContactsPage from './components/ContactsPage';
import ReportsPage from './components/ReportsPage';
import HeaderDltPage from './components/HeaderDltPage';
import IntegrationsPage from './components/IntegrationsPage';
import SupportPage from './components/SupportPage';
import AccountManagementPage from './components/AccountManagementPage';
import PlaceholderPage from './components/PlaceholderPage';
import ProfilePage from './components/ProfilePage';
import KnowledgeBasePage from './components/KnowledgeBasePage';
import ApiKeysManagementPage from './components/ApiKeysManagementPage';
import CrmConnectorsPage from './components/crm/CrmConnectorsPage';
import ThirdPartyIntegrationsPage from './components/integrations/ThirdPartyIntegrationsPage';


export interface TemplateDraft {
  idea: CampaignIdea;
  channel: Channel;
}

const App: React.FC = () => {
  const [activeLink, setActiveLink] = useState('Dashboard');
  const [isApiKeyReady, setIsApiKeyReady] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);
  const [isCustomizeMode, setIsCustomizeMode] = useState(false);
  const { currentUser } = useAuth();
  const [templateDraft, setTemplateDraft] = useState<TemplateDraft | null>(null);

  const handleUseIdea = (idea: CampaignIdea, channel: Channel) => {
    setTemplateDraft({ idea, channel });
    const targetLink = channel === Channel.WhatsApp ? 'Business WhatsApp:Templates & Approvals' : 'Google RCS Messaging:Templates & Approvals';
    setActiveLink(targetLink);
  };

  useEffect(() => {
    const checkApiKey = async () => {
      try {
        if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          setIsApiKeyReady(hasKey);
        } else {
          setIsApiKeyReady(true);
        }
      } catch (error) {
        console.error("Error checking for API key:", error);
        setIsApiKeyReady(true);
      } finally {
        setCheckingKey(false);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setIsApiKeyReady(true);
    }
  };
  
  const getPageTitle = () => {
      if (activeLink.includes(':')) {
          const parts = activeLink.split(':');
          return parts[parts.length - 1].trim();
      }
      return activeLink;
  }

  const renderContent = () => {
    const [mainPage, subPage] = activeLink.split(':');

    // Handle nested routes by delegating to parent components
    switch (mainPage) {
      case 'Dashboard':
        return <Dashboard setActiveLink={setActiveLink} isCustomizeMode={isCustomizeMode} onUseIdea={handleUseIdea} />;
      
      // Communication Channels
      case 'Bulk SMS':
        return <BulkSmsPage activeSubLink={activeLink} setActiveLink={setActiveLink} />;
      case 'Business WhatsApp':
        return <WhatsAppPage activeSubLink={activeLink} draft={templateDraft} onDraftConsumed={() => setTemplateDraft(null)} setActiveLink={setActiveLink} />;
      case 'Google RCS Messaging':
        return <RcsPage activeSubLink={activeLink} draft={templateDraft} onDraftConsumed={() => setTemplateDraft(null)} setActiveLink={setActiveLink} />;
      case 'Voice Call / OBD':
        return <VoiceObdPage activeSubLink={activeLink} setActiveLink={setActiveLink} />;
      case 'IVR Solution':
        return <PlaceholderPage pageName="IVR Solution" />;
      case 'Email Services':
        return <EmailPage activeSubLink={activeLink} setActiveLink={setActiveLink} />;
      case 'AI Voice Bot':
        return <AiVoiceBotPage />; 
      case 'Call Centre Solution':
        return <CallCentrePage />; 
      
      // Content & Compliance
      case 'Address Book':
        return <ContactsPage />;
      case 'Contacts & Lists':
        const tab = activeLink.includes('Upload') ? 'import' : 'lists';
        return <ContactsPage initialTab={tab} />;
      case 'Header & DLT Management':
        return <HeaderDltPage />; 
        
      // Account Management
      case 'Account & Billing':
        const accSubPage = subPage || 'Overview';
        return <AccountManagementPage activeTab={accSubPage} setActiveLink={setActiveLink} />;
        
      // Reporting & Analytics
      case 'Reports & Analytics':
        return <ReportsPage />; 
        
      // Administration
      case 'Compliance & Settings':
        return <PlaceholderPage pageName="Compliance Settings" />;
      case 'API & Integrations':
        if (subPage === 'API Keys Management' || subPage === 'Webhook Configuration' || subPage === 'SDK Documentation') {
            return <ApiKeysManagementPage initialTab={subPage === 'Webhook Configuration' ? 'webhooks' : subPage === 'SDK Documentation' ? 'sdks' : 'dashboard'} />;
        }
        if (subPage === 'CRM Connectors') {
            return <CrmConnectorsPage />;
        }
        if (subPage === 'Third-Party Integrations') {
            return <ThirdPartyIntegrationsPage />;
        }
        return <IntegrationsPage />;
      case 'Knowledge Base':
        return <KnowledgeBasePage activeLink={activeLink} />;
      case 'Support & Help':
        return <SupportPage />; 
      
      case 'Profile':
        return <ProfilePage />;

      default:
        // This is a catch-all for any link that might not have a direct component yet.
        const pageName = getPageTitle();
        if(pageName && pageName !== 'Dashboard') {
            return <PlaceholderPage pageName={pageName} />;
        }
        return <Dashboard setActiveLink={setActiveLink} isCustomizeMode={isCustomizeMode} onUseIdea={handleUseIdea} />;
    }
  };

  if (checkingKey) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-offWhite text-charcoal font-sans">
        <div className="text-center"><p className="text-mediumGray">Initializing...</p></div>
      </div>
    );
  }

  if (!isApiKeyReady) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-softCream font-sans">
        <div className="text-center bg-offWhite p-8 rounded-xl shadow-elevated border border-softPinkBorder max-w-md mx-4">
          <div className="mx-auto mb-6 h-12 w-12 flex items-center justify-center rounded-full bg-vibrantPink/10 text-vibrantPink">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg>
          </div>
          <h1 className="text-2xl font-bold text-charcoal mb-3">Authentication Required</h1>
          <p className="text-mediumGray mb-8">Please select a Google AI API key to power the Gemini features in this application.</p>
          <button onClick={handleSelectKey} className="w-full bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-3 px-6 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-vibrantPink focus:ring-offset-2 focus:ring-offset-offWhite shadow-subtle hover:shadow-medium">
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-softCream text-charcoal font-sans">
      <Sidebar activeLink={activeLink} setActiveLink={setActiveLink} />
      <main className="flex-1 overflow-y-auto bg-offWhite">
        <div className="p-4 sm:p-6 lg:p-8">
          <Header
            title={getPageTitle()}
            isDashboard={activeLink === 'Dashboard'}
            isCustomizeMode={isCustomizeMode}
            onToggleCustomizeMode={() => setIsCustomizeMode(prev => !prev)}
            setActiveLink={setActiveLink}
          />
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
