
import React, { useState, useCallback } from 'react';
import { Channel, CampaignIdea } from '../types';
import { generateCampaignIdeas } from '../services/geminiService';
import Spinner from './Spinner';

interface CampaignGeneratorProps {
  onUseIdea: (idea: CampaignIdea, channel: Channel) => void;
}

const CampaignGenerator: React.FC<CampaignGeneratorProps> = ({ onUseIdea }) => {
  const [channel, setChannel] = useState<Channel>(Channel.SMS);
  const [audience, setAudience] = useState('Urban youth aged 18-25');
  const [goal, setGoal] = useState('Promote a new fintech app');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ideas, setIdeas] = useState<CampaignIdea[]>([]);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    setIsLoading(true);
    setError(null);
    setIdeas([]);
    try {
      const result = await generateCampaignIdeas(channel, audience, goal);
      setIdeas(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [channel, audience, goal]);

  return (
    <div className="bg-softCream p-6 sm:p-8 rounded-xl border-2 border-lightRose shadow-elevated">
      <div className="flex items-start gap-4 mb-6">
        <div className="bg-vibrantPink/10 text-vibrantPink p-3 rounded-lg">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
        </div>
        <div>
            <h2 className="text-2xl font-semibold text-charcoal">Gemini Campaign Idea Generator</h2>
            <p className="text-mediumGray mt-1">Generate creative, compliant campaign ideas for any channel.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="channel" className="block text-sm font-medium text-charcoal mb-2">Channel</label>
            <select id="channel" value={channel} onChange={(e) => setChannel(e.target.value as Channel)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus">
              {Object.values(Channel).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="audience" className="block text-sm font-medium text-charcoal mb-2">Target Audience</label>
            <input type="text" id="audience" value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
          </div>
          <div>
            <label htmlFor="goal" className="block text-sm font-medium text-charcoal mb-2">Campaign Goal</label>
            <input type="text" id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-vibrantPink hover:bg-darkMagenta disabled:bg-disabledGray disabled:text-mediumGray disabled:cursor-not-allowed text-offWhite font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center shadow-subtle hover:shadow-medium">
            {isLoading && !ideas.length ? <Spinner /> : <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v9a1 1 0 01-1 1h-3a1 1 0 00-1 1v.5a1.5 1.5 0 01-3 0V17a1 1 0 00-1-1H4a1 1 0 01-1-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" /></svg>}
            {isLoading ? 'Generating...' : 'Generate Ideas'}
          </button>
          {ideas.length > 0 && !isLoading && (
            <button onClick={() => handleSubmit()} disabled={isLoading} className="w-full sm:w-auto bg-offWhite hover:bg-lightRose text-vibrantPink font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center border border-lightRose hover:border-vibrantPink">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.885-.666A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566z" clipRule="evenodd" /></svg>
              Generate More
            </button>
          )}
        </div>
      </form>

      {error && (
        <div className="bg-veryLightRed border-l-4 border-softRed text-charcoal p-4 rounded-r-lg mt-6" role="alert">
            <p className="font-bold">An Error Occurred</p>
            <p>{error}</p>
        </div>
      )}

      {ideas.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8 animate-fade-in">
          {ideas.map((idea, index) => (
            <div key={index} className="bg-palePink p-6 rounded-lg border border-softPinkBorder hover:shadow-medium transition-shadow flex flex-col">
              <h3 className="text-lg font-bold text-darkMagenta mb-2">{idea.headline}</h3>
              <p className="text-charcoal text-sm mb-4 flex-grow">{idea.body}</p>
              <div className="flex flex-col items-start gap-3">
                 <p className="text-xs text-mediumGray font-medium bg-lightRose inline-block px-3 py-1 rounded-full">CTA: <span className="font-semibold text-darkMagenta">{idea.cta}</span></p>
                 <button 
                    onClick={() => onUseIdea(idea, channel)}
                    className="w-full text-sm mt-2 bg-offWhite text-vibrantPink font-semibold py-2 px-4 rounded-lg transition-all duration-300 border border-lightRose hover:bg-vibrantPink hover:text-offWhite hover:border-vibrantPink"
                  >
                  Use this Idea
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CampaignGenerator;