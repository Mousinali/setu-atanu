
import React from 'react';
import PlaceholderPage from './PlaceholderPage';
import PermissionMatrixPage from './admin/PermissionMatrixPage';

interface ComplianceSettingsPageProps {
    activeSubLink: string;
}

const ComplianceSettingsPage: React.FC<ComplianceSettingsPageProps> = ({ activeSubLink }) => {
    // Extract sub-page name
    const page = activeSubLink.split(':')[1]?.trim();

    switch (page) {
        case 'Permission Matrix':
            return <PermissionMatrixPage />;
        case 'DLT/NDNC Status':
            return <PlaceholderPage pageName="DLT & NDNC Status Monitoring" />;
        case 'Audit Logs':
            return <PlaceholderPage pageName="System Audit Logs" />;
        default:
            return <PlaceholderPage pageName={page || 'Compliance Settings'} />;
    }
};

export default ComplianceSettingsPage;
