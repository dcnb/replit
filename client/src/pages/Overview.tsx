import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PoemLayoutControls } from "@/components/PoemLayoutControls";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link } from "wouter";
import { ArrowRight, Sparkles, PenTool, FileText } from "lucide-react";

export default function Overview() {
  const [creativity, setCreativity] = useState(30);
  const [spacing, setSpacing] = useState(50);
  const [alignment, setAlignment] = useState(20);

  const handleRandomize = () => {
    setCreativity(Math.floor(Math.random() * 100));
    setSpacing(Math.floor(Math.random() * 100));
    setAlignment(Math.floor(Math.random() * 100));
  };

  const getLayoutDescription = () => {
    if (creativity < 30) return "Traditional stanzas with left alignment";
    if (creativity < 70) return "Semi-experimental with varied positioning";
    return "Avant-garde circular and scattered arrangements";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <PenTool className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold" data-testid="text-app-title">Visual Poetry Generator</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Introduction */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">
                Create Poetry in New Dimensions
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Break free from traditional verse layouts. Experiment with visual poetry that spans 
                from classic stanzas to experimental circular arrangements and scattered word art.
              </p>
            </div>

            {/* Features */}
            <div className="grid gap-4">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Sparkles className="h-5 w-5 text-accent-foreground mt-1" />
                    <div>
                      <h3 className="font-semibold">Dynamic Layouts</h3>
                      <p className="text-sm text-muted-foreground">
                        Adjust creativity levels to transform your poem from traditional to experimental
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <FileText className="h-5 w-5 text-accent-foreground mt-1" />
                    <div>
                      <h3 className="font-semibold">Print Ready</h3>
                      <p className="text-sm text-muted-foreground">
                        Beautiful print layouts that preserve your visual poetry design
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Layout Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Current Layout Style</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  {getLayoutDescription()}
                </p>
                <div className="text-xs text-muted-foreground">
                  Creativity: {creativity}% • Spacing: {spacing}% • Alignment: {alignment}%
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Link href="/forme">
              <Button size="lg" className="w-full hover-elevate" data-testid="button-start-creating">
                Start Creating
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Right Column - Controls */}
          <div className="lg:sticky lg:top-24">
            <PoemLayoutControls
              creativity={creativity}
              onCreativityChange={setCreativity}
              spacing={spacing}
              onSpacingChange={setSpacing}
              alignment={alignment}
              onAlignmentChange={setAlignment}
              onRandomize={handleRandomize}
            />
          </div>
        </div>
      </main>
    </div>
  );
}