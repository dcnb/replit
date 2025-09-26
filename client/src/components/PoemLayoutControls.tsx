import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PoemLayoutSlider } from "./PoemLayoutSlider";
import { Settings, Shuffle } from "lucide-react";

interface PoemLayoutControlsProps {
  creativity: number;
  onCreativityChange: (value: number) => void;
  spacing: number;
  onSpacingChange: (value: number) => void;
  alignment: number;
  onAlignmentChange: (value: number) => void;
  onRandomize: () => void;
  isModal?: boolean;
}

export function PoemLayoutControls({
  creativity,
  onCreativityChange,
  spacing,
  onSpacingChange,
  alignment,
  onAlignmentChange,
  onRandomize,
  isModal = false
}: PoemLayoutControlsProps) {
  const controls = (
    <div className="space-y-6">
      <PoemLayoutSlider
        value={creativity}
        onValueChange={onCreativityChange}
        label="Visual Creativity"
        description="From traditional stanzas to experimental layouts"
      />
      
      <PoemLayoutSlider
        value={spacing}
        onValueChange={onSpacingChange}
        label="Line Spacing"
        description="Compact lines to scattered arrangement"
      />
      
      <PoemLayoutSlider
        value={alignment}
        onValueChange={onAlignmentChange}
        label="Text Alignment"
        description="Left-aligned to circular and varied positioning"
      />
      
      <Button 
        onClick={onRandomize} 
        variant="outline" 
        className="w-full hover-elevate"
        data-testid="button-randomize"
      >
        <Shuffle className="mr-2 h-4 w-4" />
        Random Layout
      </Button>
    </div>
  );

  if (isModal) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" data-testid="button-layout-settings">
            <Settings className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Poem Layout Settings</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {controls}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Layout Controls</CardTitle>
      </CardHeader>
      <CardContent>
        {controls}
      </CardContent>
    </Card>
  );
}