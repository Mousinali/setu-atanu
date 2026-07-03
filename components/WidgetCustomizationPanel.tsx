
import React from 'react';
import { Widget } from '../types';

interface WidgetCustomizationPanelProps {
  allWidgets: Widget[];
  visibleWidgetIds: string[];
  onAddWidget: (id: string) => void;
}

const WidgetCustomizationPanel: React.FC<WidgetCustomizationPanelProps> = ({
  allWidgets,
  visibleWidgetIds,
  onAddWidget,
}) => {

  const availableWidgets = allWidgets.filter(
    (widget) => !visibleWidgetIds.includes(widget.id)
  );

  return (
    <section className="bg-softCream border-2 border-dashed border-lightRose rounded-xl p-6 mb-8 animate-fade-in">
      <h2 className="text-xl font-semibold text-charcoal mb-4">Add Widgets to Dashboard</h2>
      {availableWidgets.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {availableWidgets.map((widget) => (
            <div key={widget.id} className="bg-offWhite p-4 rounded-lg flex items-center justify-between border border-softPinkBorder shadow-subtle">
              <span className="text-sm text-charcoal font-medium">{widget.title}</span>
              <button 
                onClick={() => onAddWidget(widget.id)}
                className="p-1.5 bg-vibrantPink/10 hover:bg-vibrantPink rounded-full text-vibrantPink hover:text-offWhite transition-all duration-300"
                aria-label={`Add ${widget.title} widget`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-mediumGray text-center py-4">All available widgets are on your dashboard.</p>
      )}
    </section>
  );
};

export default WidgetCustomizationPanel;
