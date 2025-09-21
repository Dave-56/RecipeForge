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
      <div className="container max-w-2xl mx-auto p-6 space-y-8">
        
        {/* Profile Section */}
        <Card className="hover-elevate transition-all duration-200">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Profile</CardTitle>
                <CardDescription className="mt-1">
                  Your profile information from Google
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20 ring-4 ring-primary/10">
                <AvatarImage src={user?.profileImageUrl || ""} alt={user?.firstName || "User"} />
                <AvatarFallback className="text-xl font-semibold bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                  {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <h3 className="font-semibold text-xl text-foreground">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName || 'User'
                  }
                </h3>
                <p className="text-muted-foreground text-base">{user?.email}</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"></div>
                  <span className="text-sm text-muted-foreground">Connected via Google</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Response Preferences */}
        <Card className="hover-elevate transition-all duration-200">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">AI Response Preferences</CardTitle>
                <CardDescription className="mt-1">
                  Customize how the AI study assistant responds to your questions
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            
            {/* Response Length */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <label className="text-sm font-semibold text-foreground">Response Length</label>
              </div>
              <Select value={aiResponseLength} onValueChange={setAiResponseLength}>
                <SelectTrigger className="h-12 bg-muted/30" data-testid="select-response-length">
                  <SelectValue placeholder="Select response length" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="concise" className="p-4">
                    <div className="space-y-1">
                      <div className="font-medium">Concise</div>
                      <div className="text-xs text-muted-foreground">Brief, focused explanations</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="detailed" className="p-4">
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
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <label className="text-sm font-semibold text-foreground">Response Style</label>
              </div>
              <Select value={aiResponseStyle} onValueChange={setAiResponseStyle}>
                <SelectTrigger className="h-12 bg-muted/30" data-testid="select-response-style">
                  <SelectValue placeholder="Select response style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="explanatory" className="p-4">
                    <div className="space-y-1">
                      <div className="font-medium">Explanatory</div>
                      <div className="text-xs text-muted-foreground">Clear teaching and context</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="devotional" className="p-4">
                    <div className="space-y-1">
                      <div className="font-medium">Devotional</div>
                      <div className="text-xs text-muted-foreground">Personal reflection and application</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="academic" className="p-4">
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
        <Card className="hover-elevate transition-all duration-200 border-destructive/20">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-destructive/10">
                <LogOut className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <CardTitle className="text-xl">Account</CardTitle>
                <CardDescription className="mt-1">
                  Manage your account settings
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-destructive/10">
                  <LogOut className="h-4 w-4 text-destructive" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-destructive mb-1">Sign Out</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    This will end your current session and return you to the login page.
                  </p>
                  <Button
                    variant="destructive"
                    size="default"
                    onClick={handleLogout}
                    data-testid="button-logout-settings"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}