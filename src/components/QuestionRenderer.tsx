// src/components/QuestionRenderer.tsx
import type { Question } from "../types/formTypes";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

interface Props {
  question: Question;
  value: any;
  onChange: (id: string, value: any) => void;
  onBlur?: (id: string, value: any) => void;
  error?: string;
}

export function QuestionRenderer({ question, value, onChange, onBlur, error }: Props) {
  const hasError = !!error;

  switch (question.type) {
    case "text":
      return (
        <div className="space-y-2">
          <Label htmlFor={question.id} className="text-base">
            {question.label}
            {question.required && <span className="text-destructive ml-1">*</span>}
          </Label>
          <Input
            id={question.id}
            type="text"
            value={value || ""}
            onChange={(e) => onChange(question.id, e.target.value)}
            onBlur={(e) => onBlur?.(question.id, e.target.value)}
            placeholder="Enter your answer..."
            className={cn(hasError && "border-destructive focus-visible:ring-destructive")}
          />
          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      );

    case "radio":
      return (
        <div className="space-y-3">
          <Label className="text-base">
            {question.label}
            {question.required && <span className="text-destructive ml-1">*</span>}
          </Label>
          <RadioGroup
            value={value || ""}
            onValueChange={(newValue) => onChange(question.id, newValue)}
            className="space-y-2"
          >
            {question.options?.map((opt) => (
              <div key={opt} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent transition-colors">
                <RadioGroupItem value={opt} id={`${question.id}-${opt}`} />
                <Label 
                  htmlFor={`${question.id}-${opt}`} 
                  className="flex-1 cursor-pointer font-normal"
                >
                  {opt}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      );

    case "checkbox":
      return (
        <div className="space-y-3">
          <Label className="text-base">
            {question.label}
            {question.required && <span className="text-destructive ml-1">*</span>}
          </Label>
          <div className="space-y-2">
            {question.options?.map((opt) => {
              const isChecked = value?.includes(opt) || false;
              return (
                <div 
                  key={opt} 
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent transition-colors"
                >
                  <Checkbox
                    id={`${question.id}-${opt}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      const currentValue = value || [];
                      const newValue = checked
                        ? [...currentValue, opt]
                        : currentValue.filter((v: string) => v !== opt);
                      onChange(question.id, newValue);
                    }}
                  />
                  <Label 
                    htmlFor={`${question.id}-${opt}`} 
                    className="flex-1 cursor-pointer font-normal"
                  >
                    {opt}
                  </Label>
                </div>
              );
            })}
          </div>
          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      );

    default:
      return null;
  }
}
