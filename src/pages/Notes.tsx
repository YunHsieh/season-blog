import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { FileText, Folder, FolderOpen, Search, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import mermaid from 'mermaid';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchNotes, fetchFolders, Note } from '../store/slices/notesSlice';
import {format, parseISO} from "date-fns";

const Notes = () => {
  const dispatch = useAppDispatch();
  const { notes, loading, error } = useAppSelector((state) => state.notes);
  
  console.log('Notes state:', { notes, loading, error, notesType: typeof notes, isArray: Array.isArray(notes) });
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});

  useEffect(() => {
    dispatch(fetchNotes());

    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose',
      look: 'handDrawn',
    });

    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarCollapsed(mobile); // Auto-collapse on mobile
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [dispatch]);

  useEffect(() => {
    const notesArray = Array.isArray(notes) ? notes : [];
    if (notesArray.length > 0 && !selectedNote) {
      setSelectedNote(notesArray[0]);
    }
  }, [notes, selectedNote]);

  useEffect(() => {
    // Initialize all folders as expanded by default
    const categories = Object.keys(groupedNotes);
    if (categories.length > 0) {
      const initialExpanded = categories.reduce((acc, category) => {
        acc[category] = true; // Set all folders to be expanded by default
        return acc;
      }, {} as Record<string, boolean>);
      setExpandedFolders(initialExpanded);
    }
  }, [notes]);


  // Group notes by category - ensure notes is an array
  const notesArray = Array.isArray(notes) ? notes : [];
  const groupedNotes = notesArray.reduce((acc, note) => {
    if (!acc[note.category]) {
      acc[note.category] = [];
    }
    acc[note.category].push(note);
    return acc;
  }, {} as Record<string, Note[]>);


  const generateTOC = (content: string) => {
    const headings = content.match(/^#{1,6}\s+(.+)$/gm) || [];
    return headings.map((heading, index) => {
      const level = heading.match(/^#+/)?.[0].length || 1;
      const text = heading.replace(/^#+\s+/, '');
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return { level, text, id, index };
    });
  };

  const tableOfContents = selectedNote ? generateTOC(selectedNote.content) : [];

  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderName]: !prev[folderName]
    }));
  };



  if (loading) {
    return (
      <div className="min-h-screen flex">
        {/* Left Sidebar Loading */}
        <div className={`${isMobile ? 'w-full' : 'w-80'} border-r bg-card/50 flex flex-col fixed left-0 top-16 h-[calc(100vh-4rem)] z-20`}>
          <div className="p-4">
            <Skeleton className="h-10 w-full mb-4" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-6 w-32" />
                  <div className="ml-4 space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Main Content Loading */}
        <div className={`flex-1 ${isMobile ? 'ml-0' : 'ml-80'} p-8 pt-20`}>
          <div className="max-w-4xl mx-auto space-y-6">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-32" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-500">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      
      {/* Left Sidebar - Fixed */}
      <div className={`${
        isMobile 
          ? (sidebarCollapsed ? '-translate-x-full w-80' : 'translate-x-0 w-80') 
          : (sidebarCollapsed ? 'w-16' : 'w-80')
      } border-r bg-card/90 flex flex-col fixed left-0 top-16 h-[calc(100vh-4rem)] z-20 transition-all duration-300 ease-in-out`}>
        {/* Header with expand/collapse button */}
        <div className="flex items-center justify-between p-2 md:p-3 border-b">
          <h2 className={`text-xs md:text-sm font-semibold truncate ${sidebarCollapsed ? 'hidden' : ''}`}>Notes</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="h-6 w-6 md:h-8 md:w-8 p-0 flex-shrink-0"
          >
            {sidebarCollapsed ? <ChevronRight className="h-3 w-3 md:h-4 md:w-4" /> : <ChevronLeft className="h-3 w-3 md:h-4 md:w-4" />}
          </Button>
        </div>
        {!sidebarCollapsed && (
          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        )}

        <ScrollArea className="flex-1">
          <div className={`${sidebarCollapsed ? 'p-2' : 'p-4'}`}>
            {Object.entries(groupedNotes).map(([category, notesList]) => (
              <div key={category} className="mb-6">
                {!sidebarCollapsed && (
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    {category}
                  </h3>
                )}
                <Collapsible open={expandedFolders[category]} onOpenChange={() => toggleFolder(category)}>
                  <div className="mb-3">
                    <CollapsibleTrigger asChild>
                      <div className={`flex items-center gap-2 p-2 hover:bg-accent rounded-lg transition-smooth cursor-pointer ${
                        sidebarCollapsed ? 'justify-center' : ''
                      }`}>
                        {expandedFolders[category] ? (
                          <FolderOpen size={16} className="text-primary" />
                        ) : (
                          <Folder size={16} className="text-primary" />
                        )}
                        {!sidebarCollapsed && <span className="font-medium text-sm">{category}</span>}
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className={`${sidebarCollapsed ? '' : 'ml-4'} space-y-1`}>
                      {notesList.map((note) => (
                        <Button
                          key={note.id}
                          variant={selectedNote?.id === note.id ? "secondary" : "ghost"}
                          className={`w-full h-auto p-3 text-left ${
                            sidebarCollapsed ? 'px-2 justify-center' : 'justify-start'
                          }`}
                          onClick={() => setSelectedNote(note)}
                        >
                          {sidebarCollapsed ? (
                            <FileText size={16} />
                          ) : (
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium truncate">{note.title}</div>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                <Calendar size={12} />
                                <span>{format(parseISO(note.created), 'yyyy-MM-dd HH:mm:ss')}</span>
                              </div>
                            </div>
                          )}
                        </Button>
                      ))}
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Mobile Menu Button */}
      {isMobile && sidebarCollapsed && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSidebarCollapsed(false)}
          className="fixed top-20 left-4 z-30 bg-background shadow-md"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      )}

      {/* Main Content */}
      <div className={`flex-1 flex  pt-16 ${isMobile ? 'ml-0' : (sidebarCollapsed ? 'ml-16' : 'ml-80')}`}>
        <div className={`flex-1 p-4 md:p-8 pt-20 ${isMobile ? 'mr-0' : 'mr-64'} overflow-x-auto`}>
          <div className="max-w-4xl mx-auto">
            {selectedNote ? (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2">{selectedNote.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm">
                    <span>{format(parseISO(selectedNote.updated), 'yyyy-MM-dd HH:mm:ss')}</span>
                    <span>•</span>
                    <span>{selectedNote.category}</span>
                  </div>
                </div>

                <MarkdownRenderer content={selectedNote.content} />
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-lg text-muted-foreground">Select a note to view its content</div>
              </div>
            )}
          </div>
        </div>

        {/* Table of Contents - Fixed (Hidden on mobile) */}
        {!isMobile && (
          <div className="w-64 border-l bg-card/50 p-6 fixed right-0 top-16 h-[calc(100vh-4rem)] overflow-y-auto z-10">
          <div className="pt-4">
            <h3 className="font-semibold mb-4">Table of Contents</h3>
            <nav className="space-y-2">
              {tableOfContents.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.id}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-smooth py-1 hover:translate-x-1 transform border-l-2 border-transparent hover:border-primary pl-3"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default Notes;