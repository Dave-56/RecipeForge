import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, MessageCircle, PenTool, Sparkles } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/auth/google";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-card opacity-50" />
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Study Scripture with{" "}
                <span className="text-primary">AI Insights</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Discover deeper meanings in biblical text through AI-powered explanations, 
                interactive discussions, and seamless note-taking. Transform your Bible study experience.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={handleLogin}
                className="text-lg px-8 py-3"
                data-testid="button-login"
              >
                <BookOpen className="mr-2 h-5 w-5" />
                Start Studying
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-3"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Everything you need for deeper Bible study
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Combine traditional scripture reading with modern AI assistance for 
            a more engaging and insightful study experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="text-center hover-elevate">
            <CardHeader className="pb-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">AI-Powered Explanations</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Get instant, contextual explanations for any verse or passage. 
                Understand historical context, theological significance, and practical applications.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardHeader className="pb-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Interactive Discussions</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Ask follow-up questions and dive deeper into passages that intrigue you. 
                Have meaningful conversations about scripture that enhance your understanding.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardHeader className="pb-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <PenTool className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Smart Note-Taking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                Convert your study conversations into organized notes. 
                Keep track of insights, questions, and revelations for future reference.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-card border-t">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold text-foreground">
              Ready to transform your Bible study?
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of believers who are discovering deeper insights 
              through AI-assisted Bible study.
            </p>
            <Button 
              size="lg" 
              onClick={handleLogin}
              className="text-lg px-8 py-3"
              data-testid="button-cta-login"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}