import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
  fullDate: string;
  technologies?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);

  return (
    <>
      <div className="relative max-w-2xl mx-auto">
        {/* Center line - hidden on mobile */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border/30 hidden md:block" />
        
        <div className="space-y-8 md:space-y-12">
          {items.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center animate-slide-up cursor-pointer group ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col md:flex-row`}
              style={{ animationDelay: `${index * 0.1}s` }}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedItem(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
            >
              {/* Timeline dot - adjusted for mobile */}
              <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg group-hover:scale-125 transition-smooth z-10 mb-4 md:mb-0 mx-auto md:mx-0" />
              
              {/* Content Card - full width on mobile */}
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'} text-left`}>
                <div className="bg-card border rounded-xl p-4 md:p-6 shadow-xs group-hover:shadow-lg group-hover:bg-accent/20 transition-smooth">
                  <div className="mb-3">
                    <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded">
                      {item.fullDate}
                    </span>
                  </div>
                  
                  <h3 className="text-base md:text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                    {item.title}
                  </h3>
                  <div className="text-primary/80 font-medium text-sm mb-2">{item.company}</div>
                  <p className="text-muted-foreground text-sm line-clamp-3 md:line-clamp-2">{item.description}</p>
                </div>
              </div>
              
              {/* Empty space for opposite side - only on desktop */}
              <div className="hidden md:block md:w-5/12" />
            </div>
          ))}
        </div>
      </div>

      {/* Popup Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">{selectedItem?.title}</DialogTitle>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="font-mono">{selectedItem.fullDate}</span>
                <span>•</span>
                <span className="text-primary font-medium">{selectedItem.company}</span>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">{selectedItem.description}</p>
              
              {selectedItem.technologies && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Timeline;