// src/App.tsx
import { formConfig } from "./config/formConfig";
// Alternative configurations you can import:
// import { sampleFormConfig as formConfig } from "./config/sampleFormConfig";
import { QuestionRenderer } from "./components/QuestionRenderer";
import { ProgressBar } from "./components/ProgressBar";
import { Navigation } from "./components/Navigation";
import { ChapterHeader } from "./components/ChapterHeader";
import { Card, CardContent, CardHeader } from "./components/ui/card";
import { useFormState } from "./hooks/useFormState";

function App() {
  const {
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
  } = useFormState(formConfig);

  const handleSubmit = () => {
    // Collect all answers in { questionId: answer } format
    const submissionData = { ...answers };
    
    console.log("🎉 Form submitted successfully!");
    console.log("Submission Data (questionId: answer format):", submissionData);
    
    // Also log in a more readable format for debugging
    console.log("📋 Detailed Answers:");
    Object.entries(submissionData).forEach(([questionId, answer]) => {
      console.log(`  ${questionId}: ${Array.isArray(answer) ? answer.join(', ') : answer}`);
    });
    
    // Show a nice success message
    alert(`Form submitted successfully! Check the console to see your answers.\n\nTotal questions answered: ${Object.keys(submissionData).length}`);
  };

  const currentScreenIndex = currentChapterInfo.screens.findIndex(
    screen => screen.id === currentScreenInfo.id
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 py-4 px-4 sm:py-8">
      <div className="max-w-2xl mx-auto">
        {/* Main Form Container */}
        <Card className="shadow-xl">
          {/* Header */}
          <CardHeader className="pb-6">
            <ProgressBar 
              current={progress.current}
              total={progress.total}
              percentage={progress.percentage}
            />
            
            <ChapterHeader 
              title={currentChapterInfo.title}
              screenNumber={currentScreenIndex}
              totalScreensInChapter={currentChapterInfo.screens.length}
            />
          </CardHeader>

          {/* Form Content */}
          <CardContent className="space-y-8 bg-muted/30 mx-6 rounded-lg p-6 mb-6">
            {currentQuestions.map((question) => (
              <QuestionRenderer
                key={question.id}
                question={question}
                value={answers[question.id]}
                onChange={updateAnswer}
                onBlur={validateField}
                error={errors[question.id]}
              />
            ))}
          </CardContent>

          {/* Navigation */}
          <CardContent className="pt-0">
            <Navigation
              canGoBack={canGoBack}
              isFinalScreen={isFinalScreen}
              isScreenValid={isScreenValid}
              onBack={goBack}
              onNext={goNext}
              onSubmit={handleSubmit}
            />
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          Your progress is automatically saved as you go
        </div>
      </div>
    </div>
  );
}

export default App;
