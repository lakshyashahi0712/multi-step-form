// src/hooks/useFormState.ts
import { useState, useMemo } from "react";
import type { FormConfig, Question } from "../types/formTypes";

export function useFormState(config: FormConfig) {
  const [currentChapter, setChapter] = useState(0);
  const [currentScreen, setScreen] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: any }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const currentQuestions: Question[] =
    config.chapters[currentChapter].screens[currentScreen].questions;

  const currentChapterInfo = config.chapters[currentChapter];
  const currentScreenInfo = currentChapterInfo.screens[currentScreen];

  const updateAnswer = (id: string, value: any) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    
    // Real-time validation: validate the field as user types/selects
    const question = currentQuestions.find(q => q.id === id);
    if (question?.schema) {
      const result = question.schema.safeParse(value);
      if (!result.success) {
        setErrors((prev) => ({ ...prev, [id]: result.error.issues[0].message }));
      } else {
        // Clear error if validation passes
        setErrors((prev) => ({ ...prev, [id]: "" }));
      }
    }
  };

  const validateField = (id: string, value: any) => {
    const question = currentQuestions.find(q => q.id === id);
    if (question?.schema) {
      const result = question.schema.safeParse(value);
      if (!result.success) {
        setErrors((prev) => ({ ...prev, [id]: result.error.issues[0].message }));
        return false;
      } else {
        setErrors((prev) => ({ ...prev, [id]: "" }));
        return true;
      }
    }
    return true;
  };

  const validateScreen = () => {
    const newErrors: { [key: string]: string } = {};

    currentQuestions.forEach((q) => {
      const value = answers[q.id];
      
      if (q.schema) {
        const result = q.schema.safeParse(value);
        if (!result.success) {
          newErrors[q.id] = result.error.issues[0].message;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isScreenValid = useMemo(() => {
    return currentQuestions.every((q) => {
      const value = answers[q.id];
      if (q.schema) {
        const result = q.schema.safeParse(value);
        return result.success;
      }
      return true;
    });
  }, [currentQuestions, answers]);

  const canGoBack = currentChapter > 0 || currentScreen > 0;

  const goNext = () => {
    if (!validateScreen()) return false;
    
    const chapter = config.chapters[currentChapter];
    if (currentScreen < chapter.screens.length - 1) {
      setScreen(currentScreen + 1);
    } else if (currentChapter < config.chapters.length - 1) {
      setChapter(currentChapter + 1);
      setScreen(0);
    }
    return true;
  };

  const goBack = () => {
    if (currentScreen > 0) {
      setScreen(currentScreen - 1);
    } else if (currentChapter > 0) {
      setChapter(currentChapter - 1);
      setScreen(config.chapters[currentChapter - 1].screens.length - 1);
    }
  };

  const isFinalScreen =
    currentChapter === config.chapters.length - 1 &&
    currentScreen === config.chapters[currentChapter].screens.length - 1;

  const progress = useMemo(() => {
    let totalScreens = 0;
    let completedScreens = 0;

    config.chapters.forEach((chapter, chapterIndex) => {
      chapter.screens.forEach((_, screenIndex) => {
        totalScreens++;
        if (chapterIndex < currentChapter || 
            (chapterIndex === currentChapter && screenIndex < currentScreen)) {
          completedScreens++;
        }
      });
    });

    return {
      current: completedScreens + 1,
      total: totalScreens,
      percentage: Math.round(((completedScreens + 1) / totalScreens) * 100)
    };
  }, [config, currentChapter, currentScreen]);

  return {
    currentQuestions,
    currentChapterInfo,
    currentScreenInfo,
    answers,
    errors,
    updateAnswer,
    validateField,
    goNext,
    goBack,
    isFinalScreen,
    canGoBack,
    isScreenValid,
    progress,
  };
}
