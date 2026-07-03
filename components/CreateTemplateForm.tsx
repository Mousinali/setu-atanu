
import React, { useState, useEffect } from 'react';
import { TemplateDraft } from '../App';
import { Channel, Template } from '../types';

interface CreateTemplateFormProps {
    draft: TemplateDraft | null;
    onClose: () => void;
    onSubmit: (templateData: Omit<Template, 'id' | 'status' | 'createdDate'>) => void;
}

const CreateTemplateForm: React.FC<CreateTemplateFormProps> = ({ draft, onClose, onSubmit }) => {
    const [templateName, setTemplateName] = useState('');
    const [channel, setChannel] = useState<Channel>(Channel.SMS);
    const [content, setContent] = useState('');

    useEffect(() => {
        if (draft) {
            setTemplateName(draft.idea.headline);
            setChannel(draft.channel);
            setContent(draft.idea.body);
        }
    }, [draft]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!templateName || !content) {
            alert('Please fill out all fields.');
            return;
        }
        onSubmit({
            name: templateName,
            channel,
            content,
        });
    };
    
    const getChannelSpecificLabels = () => {
        switch(channel) {
            case Channel.Email:
                return {
                    nameLabel: 'Template Name / Internal Title',
                    contentLabel: 'Email Body Content',
                    contentPlaceholder: 'Compose the body of your email template...'
                };
            case Channel.WhatsApp:
                 return {
                    nameLabel: 'Template Name',
                    contentLabel: 'WhatsApp Message Content',
                    contentPlaceholder: 'Enter your WhatsApp template message. Use {{1}}, {{2}} for variables.'
                };
            default: // SMS and others
                return {
                    nameLabel: 'DLT Template Name',
                    contentLabel: 'DLT Template Content',
                    contentPlaceholder: 'Enter your DLT-approved message content. Use {#var#} for variables.'
                };
        }
    };
    
    const labels = getChannelSpecificLabels();

    return (
        <div className="animate-fade-in">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-charcoal">Create New Template</h2>
                    <p className="text-mediumGray mt-1">Define your message for approval and future campaigns.</p>
                </div>
                <button onClick={onClose} className="text-mediumGray hover:text-charcoal p-1 rounded-full -mt-1 -mr-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="bg-offWhite p-8 mt-8 rounded-xl border border-softPinkBorder shadow-subtle space-y-6">
                {draft && (
                    <div className="bg-palePink p-4 rounded-lg border border-softPinkBorder">
                        <p className="text-sm font-semibold text-charcoal">
                            ✓ Using campaign idea: "<span className="italic">{draft.idea.headline}</span>"
                        </p>
                    </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label htmlFor="templateName" className="block text-sm font-medium text-charcoal mb-2">{labels.nameLabel}</label>
                        <input type="text" id="templateName" value={templateName} onChange={(e) => setTemplateName(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" required />
                    </div>
                     <div>
                        <label htmlFor="channel" className="block text-sm font-medium text-charcoal mb-2">Channel</label>
                        <select id="channel" value={channel} onChange={(e) => setChannel(e.target.value as Channel)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" disabled={!!draft}>
                            {Object.values(Channel).map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                         {!!draft && <p className="text-xs text-lightGray mt-1">Channel is locked when using a campaign idea.</p>}
                    </div>
                </div>
                
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-charcoal mb-2">{labels.contentLabel}</label>
                    <textarea 
                        id="content" 
                        rows={8} 
                        value={content} 
                        onChange={(e) => setContent(e.target.value)} 
                        placeholder={labels.contentPlaceholder}
                        className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus font-mono text-sm"
                        required
                    ></textarea>
                </div>
                
                <div className="flex justify-end gap-4 pt-4">
                    <button type="button" onClick={onClose} className="bg-offWhite text-vibrantPink font-semibold py-2 px-5 rounded-lg transition-all duration-300 border border-lightRose hover:bg-lightRose hover:text-darkMagenta hover:border-vibrantPink">
                        Cancel
                    </button>
                    <button type="submit" className="bg-vibrantPink hover:bg-darkMagenta text-offWhite font-bold py-2 px-5 rounded-lg transition-colors shadow-subtle hover:shadow-medium">
                        Submit for Approval
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTemplateForm;