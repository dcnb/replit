import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PoemLayoutControls } from "@/components/PoemLayoutControls";
import { PoemForm } from "@/components/PoemForm";
import { PrintView } from "@/components/PrintView";
import { Link } from "wouter";
import { ArrowLeft, PenTool } from "lucide-react";

interface PoemLine {
  id: string;
  text: string;
  style: {
    left: string;
    top: string;
    transform?: string;
    fontSize?: string;
    fontFamily?: string;
  };
}

export default function Forme() {
  const [creativity, setCreativity] = useState(30);
  const [spacing, setSpacing] = useState(50);
  const [alignment, setAlignment] = useState(20);
  const [poemLines, setPoemLines] = useState<PoemLine[]>([]);

  const handleRandomize = () => {
    setCreativity(Math.floor(Math.random() * 100));
    setSpacing(Math.floor(Math.random() * 100));
    setAlignment(Math.floor(Math.random() * 100));
  };

  // Load saved settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('poemSettings');
    if (savedSettings) {
      const { creativity: c, spacing: s, alignment: a } = JSON.parse(savedSettings);
      setCreativity(c || 30);
      setSpacing(s || 50);
      setAlignment(a || 20);
    }
  }, []);

  // Save settings to localStorage when they change
  useEffect(() => {
    localStorage.setItem('poemSettings', JSON.stringify({ creativity, spacing, alignment }));
  }, [creativity, spacing, alignment]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back-to-overview">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <PenTool className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold" data-testid="text-forme-title">Poetry Canvas</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <PrintView lines={poemLines} title="My Visual Poem" />
            <PoemLayoutControls
              creativity={creativity}
              onCreativityChange={setCreativity}
              spacing={spacing}
              onSpacingChange={setSpacing}
              alignment={alignment}
              onAlignmentChange={setAlignment}
              onRandomize={handleRandomize}
              isModal={true}
            />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Instructions */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Create Your Visual Poem</h2>
            <p className="text-muted-foreground">
              Fill in the form fields below to bring your poem to life. 
              Use the settings button to adjust the layout style.
            </p>
          </div>

          {/* Poem Form */}
          <PoemForm
            creativity={creativity}
            spacing={spacing}
            alignment={alignment}
            onLinesChange={setPoemLines}
          />

          {/* Layout Info */}
          <div className="text-center text-sm text-muted-foreground">
            Current style: {creativity < 30 ? 'Traditional' : creativity < 70 ? 'Experimental' : 'Avant-garde'} layout
            {poemLines.filter(line => line.text.trim() !== '').length > 0 && 
              ` • ${poemLines.filter(line => line.text.trim() !== '').length} lines written`
            }
          </div>
        </div>
      </main>
    </div>
  );
}