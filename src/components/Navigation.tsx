// src/components/Navigation.tsx
import { Button } from "./ui/button";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

interface Props {
  canGoBack: boolean;
  isFinalScreen: boolean;
  isScreenValid: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function Navigation({ 
  canGoBack, 
  isFinalScreen, 
  isScreenValid, 
  onBack, 
  onNext, 
  onSubmit 
}: Props) {
  return (
    <div className="flex justify-between items-center pt-6 border-t">
      <Button
        onClick={onBack}
        disabled={!canGoBack}
        variant="outline"
        className="gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {isFinalScreen ? (
        <Button
          onClick={onSubmit}
          disabled={!isScreenValid}
          className="gap-2 bg-green-600 hover:bg-green-700"
        >
          <Check className="h-4 w-4" />
          Submit Form
        </Button>
      ) : (
        <Button
          onClick={onNext}
          disabled={!isScreenValid}
          className="gap-2"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}