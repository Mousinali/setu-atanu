
import React, { useState } from 'react';
import CreateTemplateForm from '../CreateTemplateForm';
import { Template, Channel } from '../../types';

const initialTemplates: Template[] = [
    { id: '1', name: 'Welcome Series - Email 1', channel: Channel.Email, content: 'Welcome to our service...', status: 'Approved', createdDate: '2023-01-01' } as Template,
    { id: '2', name: 'Monthly Newsletter Layout', channel: Channel.Email, content: 'Here are the updates...', status: 'Draft', createdDate: '2023-02-01' } as Template,
    { id: '3', name: 'Order Confirmation', channel: Channel.Email, content: 'Your order #12345...', status: 'Approved', createdDate: '2023-03-10' } as Template,
];

const EmailTemplatesPage: React.FC = () => {
    const [templates, setTemplates] = useState<Template[]>(initialTemplates);
    const [isCreating, setIsCreating] = useState(false);

    const handleCreate = (data: Omit<Template, 'id' | 'status' | 'createdDate'>) => {
        const newTemplate: Template = {
            ...data,
            id: Date.now().toString(),
            status: 'Pending',
            createdDate: new Date().toISOString().split('T')[0],
        };
        setTemplates([newTemplate, ...templates]);
        setIsCreating(false);
    };

    if (isCreating) {
        return <CreateTemplateForm draft={null} onClose={() => setIsCreating(false)} onSubmit={handleCreate} />;
    }

    return (
        <div className="bg-offWhite p-6 rounded-xl border border-softPinkBorder shadow-subtle animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-charcoal">Email Templates</h3>
                    <p className="text-sm text-mediumGray mt-1">Design and manage your HTML and text email templates.</p>
                </div>
                <button 
                    onClick={() => setIsCreating(true)}
                    className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-subtle hover:shadow-medium"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                    Create New Template
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-mediumGray">
                    <thead className="text-xs text-charcoal uppercase bg-palePink">
                        <tr>
                            <th className="px-6 py-3 rounded-l-lg">Template Name</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Created Date</th>
                            <th className="px-6 py-3 rounded-r-lg text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {templates.map((template) => (
                            <tr key={template.id} className="bg-offWhite border-b border-veryLightPink last:border-b-0 hover:bg-softCream transition-colors">
                                <td className="px-6 py-4 font-medium text-charcoal">{template.name}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                        template.status === 'Approved' ? 'bg-veryLightGreen text-freshGreen' :
                                        template.status === 'Pending' ? 'bg-veryLightAmber text-warmAmber' :
                                        template.status === 'Draft' ? 'bg-veryLightPink text-mediumGray' :
                                        'bg-veryLightRed text-softRed'
                                    }`}>
                                        {template.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{template.createdDate}</td>
                                <td className="px-6 py-4 text-right space-x-4">
                                    <button className="text-vibrantPink hover:underline font-medium">Edit</button>
                                    <button className="text-mediumGray hover:text-softRed font-medium">Delete</button>
                                </td>
                            </tr>
                        ))}
                        {templates.length === 0 && (
                            <tr><td colSpan={4} className="text-center py-8">No templates found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmailTemplatesPage;
