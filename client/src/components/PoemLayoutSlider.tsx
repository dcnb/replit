import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface PoemLayoutSliderProps {
  value: number;
  onValueChange: (value: number) => void;
  label: string;
  description: string;
}

export function PoemLayoutSlider({ value, onValueChange, label, description }: PoemLayoutSliderProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <Label className="text-sm font-medium">{label}</Label>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Slider
        value={[value]}
        onValueChange={(values) => onValueChange(values[0])}
        min={0}
        max={100}
        step={1}
        className="w-full"
        data-testid={`slider-${label.toLowerCase().replace(/\s+/g, '-')}`}
      />
      <div className="text-xs text-muted-foreground text-right">
        {value}%
      </div>
    </div>
  );
}