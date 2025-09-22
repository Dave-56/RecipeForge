import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Book, Settings, LogOut, User, ChevronDown, FileText } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { books } from "@/lib/fixtures";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User as UserType } from "@shared/schema";

interface TopBarProps {
  onNotesClick?: () => void;
}

export default function TopBar({ onNotesClick }: TopBarProps) {
  const { currentBook, currentChapter, setCurrentBook, setCurrentChapter, clearSelection } = useAppStore();
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  
  // Check if we're in auth bypass mode
  const isTestMode = import.meta.env.VITE_AUTH_BYPASS === 'true';

  const selectedBook = books.find(book => book.name === currentBook);
  const chapters = selectedBook ? Array.from({ length: selectedBook.chapters }, (_, i) => i + 1) : [];

  const handleSettings = () => {
    // Clear any selections and navigate to settings
    clearSelection();
    setLocation('/settings');
  };

  const handleLogout = () => {
    window.location.href = '/api/auth/logout';
  };

  const handleHomeClick = () => {
    // Clear any selections and navigate to home
    clearSelection();
    setLocation('/');
  };

  const handleNotesClick = () => {
    // Clear any selections and navigate to notes
    clearSelection();
    setLocation('/notes');
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80">
            <Book className="h-4 w-4 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Scriptus</h1>
          <div className="hidden sm:block w-px h-6 bg-border" />
          <button 
            onClick={handleHomeClick}
            className="hidden sm:inline text-sm text-muted-foreground font-medium hover:text-foreground transition-colors cursor-pointer"
            data-testid="button-home"
          >
            AI Study Platform
          </button>
          {isTestMode && (
            <div className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-md border border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800">
              TEST MODE
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={currentBook} onValueChange={(book) => {
            clearSelection(); // Clear selection when changing books
            setCurrentBook(book);
            setLocation(`/book/${book}`); // Navigate to book chapters page
          }}>
            <SelectTrigger className="w-36 h-9" data-testid="select-book">
              <SelectValue placeholder="Select Book" />
            </SelectTrigger>
            <SelectContent>
              {books.map((book) => (
                <SelectItem key={book.name} value={book.name}>
                  {book.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={currentChapter.toString()} onValueChange={(value) => {
            const newChapter = parseInt(value);
            clearSelection(); // Clear selection when changing chapters
            setCurrentChapter(newChapter);
            setLocation(`/study/${currentBook}/${newChapter}`); // Navigate to study page for new chapter
          }}>
            <SelectTrigger className="w-24 h-9" data-testid="select-chapter">
              <SelectValue placeholder="Ch" />
            </SelectTrigger>
            <SelectContent>
              {chapters.map((chapter) => (
                <SelectItem key={chapter} value={chapter.toString()}>
                  Ch {chapter}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={handleNotesClick}
          data-testid="button-notes"
          className="h-9 w-9"
        >
          <FileText className="h-4 w-4" />
        </Button>

        <Button 
          variant="ghost" 
          size="icon"
          onClick={handleSettings}
          data-testid="button-settings"
          className="h-9 w-9"
        >
          <Settings className="h-4 w-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="h-9 px-3 gap-2 hover-elevate"
              data-testid="button-user-menu"
            >
              <Avatar className="h-6 w-6">
                <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "User"} />
                <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                  {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:inline text-sm font-medium">
                {user?.firstName || user?.email?.split('@')[0] || 'User'}
              </span>
              <ChevronDown className="h-3 w-3 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout" className="text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}