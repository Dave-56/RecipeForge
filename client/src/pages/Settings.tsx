import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, User, Bot, LogOut } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useAppStore } from "@/lib/store";

export default function Settings() {
  const { user } = useAuth();
  const { aiResponseLength, aiResponseStyle, setAiResponseLength, setAiResponseStyle, currentBook, currentChapter } = useAppStore();

  const handleLogout = () => {
    window.location.href = '/api/auth/logout';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center gap-4 p-4 border-b">
        <Link href={`/study/${currentBook}/${currentChapter}`}>
          <Button variant="ghost" size="sm" data-testid="button-back-home">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Study
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">Settings</h1>
      </header>

      {/* Main Content */}
      <div className="container max-w-2xl mx-auto p-6 space-y-6">
        
        {/* Profile Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle>Profile</CardTitle>
            </div>
            <CardDescription>
              Your profile information from Google
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "User"} />
                <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                  {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="font-medium text-lg">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName || 'User'
                  }
                </p>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Response Preferences */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <CardTitle>AI Response Preferences</CardTitle>
            </div>
            <CardDescription>
              Customize how the AI study assistant responds to your questions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Response Length */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Response Length</label>
              <Select value={aiResponseLength} onValueChange={setAiResponseLength}>
                <SelectTrigger data-testid="select-response-length">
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
            <div className="space-y-2">
              <label className="text-sm font-medium">Response Style</label>
              <Select value={aiResponseStyle} onValueChange={setAiResponseStyle}>
                <SelectTrigger data-testid="select-response-style">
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
            <CardTitle>Account</CardTitle>
            <CardDescription>
              Manage your account settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={handleLogout}
              data-testid="button-logout-settings"
              className="w-full sm:w-auto"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}