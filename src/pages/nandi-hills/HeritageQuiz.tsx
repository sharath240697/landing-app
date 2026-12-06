import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Flex } from '@chakra-ui/react';
import {
  QUIZ_CATEGORIES,
  QUIZ_CATEGORY_MAP,
  QUIZ_QUESTIONS,
  QuizFilterKey,
} from './nandiData';

const OPTION_LETTERS = 'ABCD';

export function HeritageQuiz() {
  const [selectedSet, setSelectedSet] = useState<QuizFilterKey>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const questions = useMemo(
    () =>
      selectedSet === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.set === selectedSet),
    [selectedSet],
  );

  const isComplete = currentIndex >= questions.length;
  const currentQuestion = !isComplete ? questions[currentIndex] : undefined;
  const isAnswered = selectedOption !== null;
  const progressPercent = questions.length > 0 ? (currentIndex / questions.length) * 100 : 0;
  const completionPercent =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const completionMessage =
    completionPercent >= 80
      ? 'The hill would be proud.'
      : completionPercent >= 50
        ? 'A good climb. A few layers left to explore.'
        : 'Every visit to the hill teaches something new.';

  useEffect(() => {
    if (isAnswered) {
      nextButtonRef.current?.focus();
    }
  }, [isAnswered]);

  const handleSelectSet = (setKey: QuizFilterKey) => {
    setSelectedSet(setKey);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    cardRef.current?.scrollIntoView({ block: 'nearest' });
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
  };

  const isCorrect =
    currentQuestion !== undefined &&
    selectedOption !== null &&
    selectedOption === currentQuestion.correctIndex;

  return (
    <Box as="section" className="band quiz" id="quiz">
      <Box className="wrap">
        <h2>Heritage, history and geology quiz</h2>
        <p className="intro">
          Twenty-two questions in four sets. Play them all or pick a set. Play in teams: children
          answer first, then parents.
        </p>

        <Flex className="sets" id="sets" role="group" aria-label="Choose a set">
          <Button
            variant="unstyled"
            type="button"
            aria-pressed={selectedSet === 'all'}
            onClick={() => handleSelectSet('all')}
          >
            All sets
          </Button>
          {QUIZ_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              variant="unstyled"
              type="button"
              aria-pressed={selectedSet === category.id}
              onClick={() => handleSelectSet(category.id)}
            >
              Set {category.id}: {category.name}
            </Button>
          ))}
        </Flex>

        <Box className="qcard" id="card" ref={cardRef} aria-live="polite">
          {isComplete || !currentQuestion ? (
            <Box className="done">
              <Box className="big">
                {score} / {questions.length}
              </Box>
              <p>{completionMessage}</p>
              <Flex className="row" justifyContent="center">
                <Button variant="unstyled" className="btn go" type="button" onClick={handleRestart}>
                  Play again
                </Button>
              </Flex>
            </Box>
          ) : (
            <>
              <Flex className="meta">
                <span>
                  Set {currentQuestion.set}: {QUIZ_CATEGORY_MAP[currentQuestion.set]}
                </span>
                <span>
                  Question {currentIndex + 1} of {questions.length} · Score {score}
                </span>
              </Flex>

              <Box className="bar">
                <i style={{ width: `${progressPercent}%` }} />
              </Box>

              <h3>{currentQuestion.question}</h3>

              <Box className="opts">
                {currentQuestion.options.map((optionText, idx) => {
                  const isRightOption = isAnswered && idx === currentQuestion.correctIndex;
                  const isWrongSelected =
                    isAnswered && selectedOption === idx && idx !== currentQuestion.correctIndex;
                  const optClass = `opt${isRightOption ? ' right' : ''}${isWrongSelected ? ' wrong' : ''}`;

                  return (
                    <Button
                      key={`${currentQuestion.id}-${idx}`}
                      variant="unstyled"
                      type="button"
                      className={optClass}
                      display="flex"
                      justifyContent="flex-start"
                      height="auto"
                      whiteSpace="normal"
                      fontWeight="normal"
                      _disabled={{ opacity: 1, cursor: 'default' }}
                      isDisabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span>
                        {currentQuestion.options.length > 2 ? `${OPTION_LETTERS[idx]}.` : ''}
                      </span>
                      {optionText}
                    </Button>
                  );
                })}
              </Box>

              {isAnswered ? (
                <Box id="why" className={isCorrect ? 'why' : 'why no'}>
                  <b>{isCorrect ? 'Correct.' : 'Not quite.'}</b> The answer is{' '}
                  {currentQuestion.options.length > 2
                    ? `${OPTION_LETTERS[currentQuestion.correctIndex]}, `
                    : ''}
                  {currentQuestion.options[currentQuestion.correctIndex]}.
                  {currentQuestion.explanation ? ` ${currentQuestion.explanation}` : ''}
                </Box>
              ) : (
                <div id="why" />
              )}

              <Flex className="row">
                <span />
                <Button
                  ref={nextButtonRef}
                  variant="unstyled"
                  className="btn go"
                  type="button"
                  hidden={!isAnswered}
                  style={!isAnswered ? { display: 'none' } : undefined}
                  onClick={handleNext}
                >
                  {currentIndex + 1 < questions.length ? 'Next question' : 'See my score'}
                </Button>
              </Flex>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}
