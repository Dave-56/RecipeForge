import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, LogOut } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useAppStore } from "@/lib/store";

export default function Settings() {
  const { user } = useAuth();
  const { aiResponseLength, aiResponseStyle, setAiResponseLength, setAiResponseStyle, currentBook, currentChapter } = useAppStore();

  const handleLogout = () => {
    window.location.href = '/api/auth/logout';
  };

  // Safe back navigation - default to home if no study context
  const backHref = currentBook && currentChapter ? `/study/${currentBook}/${currentChapter}` : '/';

  return (
    <div className="bg-background h-full overflow-y-auto">
      {/* Header */}
      <header className="flex items-center gap-4 p-4 border-b">
        <Link href={backHref}>
          <Button variant="ghost" size="sm" data-testid="button-back-home">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {currentBook && currentChapter ? 'Back to Study' : 'Back to Home'}
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">Settings</h1>
      </header>

      {/* Main Content */}
      <div className="container max-w-2xl mx-auto p-6 space-y-6">
        
        {/* Profile Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Profile</CardTitle>
            <CardDescription>
              Your profile information from Google
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "User"} />
                <AvatarFallback className="text-sm font-medium">
                  {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h3 className="font-medium">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName || 'User'
                  }
                </h3>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400"></div>
                  <span className="text-xs text-muted-foreground">Connected via Google</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Response Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Response Preferences</CardTitle>
            <CardDescription>
              Customize how the AI study assistant responds to your questions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Response Length */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Response Length</label>
              <Select value={aiResponseLength} onValueChange={setAiResponseLength}>
                <SelectTrigger className="w-48 text-left" data-testid="select-response-length">
                  <SelectValue placeholder="Select response length" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="concise">
                    <div className="space-y-1">
                      <div className="font-medium">Concise</div>
                      <div className="text-xs text-muted-foreground">Brief, focused explanations</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="detailed">
                    <div className="space-y-1">
                      <div className="font-medium">Detailed</div>
                      <div className="text-xs text-muted-foreground">Comprehensive, thorough responses</div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Response Style */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Response Style</label>
              <Select value={aiResponseStyle} onValueChange={setAiResponseStyle}>
                <SelectTrigger className="w-48 text-left" data-testid="select-response-style">
                  <SelectValue placeholder="Select response style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="explanatory">
                    <div className="space-y-1">
                      <div className="font-medium">Explanatory</div>
                      <div className="text-xs text-muted-foreground">Clear teaching and context</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="devotional">
                    <div className="space-y-1">
                      <div className="font-medium">Devotional</div>
                      <div className="text-xs text-muted-foreground">Personal reflection and application</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="academic">
                    <div className="space-y-1">
                      <div className="font-medium">Academic</div>
                      <div className="text-xs text-muted-foreground">Scholarly analysis and commentary</div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

          </CardContent>
        </Card>

        {/* Account Management */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Account</CardTitle>
            <CardDescription>
              Manage your account settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Sign Out</h4>
              <p className="text-sm text-muted-foreground">
                This will end your current session and return you to the login page.
              </p>
              <Button
                variant="destructive"
                size="default"
                onClick={handleLogout}
                data-testid="button-logout-settings"
                className="max-w-fit"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}