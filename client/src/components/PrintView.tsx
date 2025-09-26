import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Printer } from "lucide-react";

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

interface PrintViewProps {
  lines: PoemLine[];
  title?: string;
}

export function PrintView({ lines, title = "Untitled Poem" }: PrintViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const printableLines = lines.filter(line => line.text.trim() !== '');

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="hover-elevate" data-testid="button-print-preview">
          <Printer className="mr-2 h-4 w-4" />
          Print Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl sm:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Print Preview</DialogTitle>
        </DialogHeader>
        
        <div className="relative">
          {/* Print Preview */}
          <div className="relative w-full h-[500px] bg-white border border-border rounded-lg overflow-hidden print:border-0 print:shadow-none">
            <div className="absolute inset-0 p-8">
              <h1 className="text-2xl font-serif text-black mb-8 print:mb-12">{title}</h1>
              
              {printableLines.map((line) => (
                <div
                  key={line.id}
                  className="absolute text-black"
                  style={{
                    left: line.style.left,
                    top: `calc(${line.style.top} + 2rem)`, // Offset for title
                    transform: line.style.transform,
                    fontSize: line.style.fontSize || '1rem',
                    fontFamily: line.style.fontFamily || 'Georgia, serif'
                  }}
                >
                  {line.text}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center mt-4 print:hidden">
            <Button onClick={handlePrint} data-testid="button-print">
              <Printer className="mr-2 h-4 w-4" />
              Print Poem
            </Button>
          </div>
        </div>
      </DialogContent>

    </Dialog>
  );
}