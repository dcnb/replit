import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";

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

interface PoemFormProps {
  creativity: number;
  spacing: number;
  alignment: number;
  onLinesChange?: (lines: PoemLine[]) => void;
}

export function PoemForm({ creativity, spacing, alignment, onLinesChange }: PoemFormProps) {
  const [lines, setLines] = useState<PoemLine[]>([]);

  // Generate poem layout based on creativity settings
  const generateLayout = () => {
    const numLines = 8 + Math.floor(Math.random() * 6); // 8-14 lines
    const newLines: PoemLine[] = [];

    for (let i = 0; i < numLines; i++) {
      let style: PoemLine['style'];
      
      if (creativity < 30) {
        // Traditional layout - left aligned stanzas
        const stanza = Math.floor(i / 4);
        style = {
          left: '10%',
          top: `${15 + (i * 8) + (stanza * spacing * 0.3)}%`,
          fontFamily: 'Georgia, serif'
        };
      } else if (creativity < 70) {
        // Semi-experimental - varied alignment
        const alignmentVariation = (alignment / 100) * 60;
        style = {
          left: `${10 + (i % 3) * alignmentVariation}%`,
          top: `${15 + (i * (8 + spacing * 0.1))}%`,
          fontFamily: creativity > 50 ? 'JetBrains Mono, monospace' : 'Georgia, serif'
        };
      } else {
        // Highly experimental - circular or scattered
        const angle = (i / numLines) * 2 * Math.PI;
        const radius = 25 + (spacing / 100) * 15;
        const centerX = 50;
        const centerY = 50;
        
        style = {
          left: `${centerX + Math.cos(angle) * radius}%`,
          top: `${centerY + Math.sin(angle) * radius}%`,
          transform: `rotate(${angle * (alignment / 100) * 90}deg)`,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: `${0.9 + Math.random() * 0.4}rem`
        };
      }

      newLines.push({
        id: `line-${i}`,
        text: '',
        style
      });
    }

    setLines(newLines);
    onLinesChange?.(newLines);
  };

  // Regenerate layout when controls change
  useEffect(() => {
    generateLayout();
  }, [creativity, spacing, alignment]);

  const updateLineText = (id: string, text: string) => {
    const updatedLines = lines.map(line => 
      line.id === id ? { ...line, text } : line
    );
    setLines(updatedLines);
    onLinesChange?.(updatedLines);
  };

  return (
    <div className="relative w-full h-[600px] bg-card rounded-lg border p-4 overflow-hidden">
      <div className="absolute inset-0 p-8">
        {lines.map((line, index) => (
          <div
            key={line.id}
            className="absolute"
            style={{
              left: line.style.left,
              top: line.style.top,
              transform: line.style.transform,
              fontSize: line.style.fontSize,
              fontFamily: line.style.fontFamily
            }}
          >
            <Input
              value={line.text}
              onChange={(e) => updateLineText(line.id, e.target.value)}
              placeholder={`Line ${index + 1}`}
              className="border-dashed border-muted-foreground/30 bg-transparent text-foreground placeholder:text-muted-foreground/50 min-w-[200px]"
              data-testid={`input-poem-line-${index}`}
            />
          </div>
        ))}
      </div>
      
      <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
        {lines.length} lines • {creativity < 30 ? 'Traditional' : creativity < 70 ? 'Experimental' : 'Avant-garde'} layout
      </div>
    </div>
  );
}