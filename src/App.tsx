import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Trophy, RefreshCcw, BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';
import { ALL_QUESTIONS, QUESTIONS_PART1, QUESTIONS_PART2 } from './constants';
import { QuizState } from './types';

export default function App() {
  const [state, setState] = useState<QuizState>({
    answers: {},
    submitted: false,
  });
  const [currentPart, setCurrentPart] = useState<1 | 2>(1);

  const questions = currentPart === 1 ? QUESTIONS_PART1 : QUESTIONS_PART2;

  const score = useMemo(() => {
    if (!state.submitted) return 0;
    const correctCount = ALL_QUESTIONS.reduce((acc, q) => {
      return acc + (state.answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    return (10 * correctCount) / ALL_QUESTIONS.length;
  }, [state.submitted, state.answers]);

  const correctCount = useMemo(() => {
    return ALL_QUESTIONS.reduce((acc, q) => {
      return acc + (state.answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
  }, [state.answers]);

  const handleSelect = (questionId: number, answer: string) => {
    if (state.submitted) return;
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer }
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(state.answers).length < ALL_QUESTIONS.length) {
      if (!confirm('Bạn chưa trả lời hết tất cả các câu hỏi. Bạn có chắc chắn muốn nộp bài không?')) {
        return;
      }
    }
    setState(prev => ({ ...prev, submitted: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setState({ answers: {}, submitted: false });
    setCurrentPart(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAnswerCorrect = (questionId: number) => {
    const question = ALL_QUESTIONS.find(q => q.id === questionId);
    return state.answers[questionId] === question?.correctAnswer;
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#1a1a1a] font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white border-b border-black/5 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-xl">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">Collocation Master</h1>
              <p className="text-xs text-black/40 uppercase tracking-widest font-semibold">Luyện thi vào lớp 10</p>
            </div>
          </div>
          {state.submitted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-bold border border-emerald-100"
            >
              <Trophy className="w-4 h-4" />
              <span>Điểm: {score.toFixed(1)}/10</span>
            </motion.div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        {!state.submitted && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 bg-white p-8 rounded-3xl shadow-sm border border-black/5"
          >
            <h2 className="text-2xl font-bold mb-4">Chào bạn! 👋</h2>
            <p className="text-black/60 leading-relaxed mb-6">
              Tinh thần học tập của bạn thực sự vô cùng bền bỉ. Việc luyện tập ngay sau khi học lý thuyết là phương pháp tối ưu nhất để những cụm từ "cứng đầu" này tự động in sâu vào não bộ.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-2xl text-sm font-medium border border-blue-100">
                50 Câu trắc nghiệm
              </div>
              <div className="bg-purple-50 text-purple-700 px-4 py-2 rounded-2xl text-sm font-medium border border-purple-100">
                Thang điểm 10
              </div>
              <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-2xl text-sm font-medium border border-orange-100">
                Collocations sát đề thi
              </div>
            </div>
          </motion.section>
        )}

        {/* Results Summary */}
        <AnimatePresence>
          {state.submitted && (
            <motion.section 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 overflow-hidden"
            >
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full mb-6">
                  <Trophy className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Kết quả của bạn</h2>
                <div className="text-5xl font-black text-emerald-600 mb-4">{score.toFixed(1)}<span className="text-2xl text-black/20">/10</span></div>
                <p className="text-black/60 mb-8">Bạn đã trả lời đúng {correctCount} trên tổng số {ALL_QUESTIONS.length} câu hỏi.</p>
                <button 
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-8 py-4 rounded-2xl font-bold hover:bg-black transition-colors"
                >
                  <RefreshCcw className="w-5 h-5" />
                  Làm lại bài tập
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Part Navigation */}
        <div className="flex items-center gap-2 mb-8 bg-white p-1.5 rounded-2xl border border-black/5 w-fit mx-auto">
          <button 
            onClick={() => setCurrentPart(1)}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${currentPart === 1 ? 'bg-[#1a1a1a] text-white shadow-lg' : 'text-black/40 hover:text-black/60'}`}
          >
            Phần 1: Make, Do, Take, Have
          </button>
          <button 
            onClick={() => setCurrentPart(2)}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${currentPart === 2 ? 'bg-[#1a1a1a] text-white shadow-lg' : 'text-black/40 hover:text-black/60'}`}
          >
            Phần 2: Pay, Catch, Keep & Nâng cao
          </button>
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <motion.div 
              key={q.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-white p-6 rounded-3xl shadow-sm border transition-all ${
                state.submitted 
                  ? isAnswerCorrect(q.id) 
                    ? 'border-emerald-200 bg-emerald-50/30' 
                    : 'border-red-200 bg-red-50/30'
                  : 'border-black/5'
              }`}
            >
              <div className="flex items-start gap-4 mb-6">
                <span className="bg-[#f5f5f5] text-black/40 font-mono text-sm px-3 py-1 rounded-lg shrink-0">
                  {q.id.toString().padStart(2, '0')}
                </span>
                <h3 className="text-lg font-medium leading-relaxed pt-0.5">
                  {q.text}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((option, optIdx) => {
                  const isSelected = state.answers[q.id] === option;
                  const isCorrect = q.correctAnswer === option;
                  
                  let buttonClass = "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left font-medium ";
                  
                  if (state.submitted) {
                    if (isSelected) {
                      buttonClass += isCorrect 
                        ? "border-emerald-500 bg-emerald-500 text-white" 
                        : "border-red-500 bg-red-500 text-white";
                    } else if (isCorrect) {
                      buttonClass += "border-emerald-200 bg-emerald-50 text-emerald-700";
                    } else {
                      buttonClass += "border-transparent bg-[#f5f5f5] text-black/20";
                    }
                  } else {
                    buttonClass += isSelected 
                      ? "border-[#1a1a1a] bg-[#1a1a1a] text-white shadow-md" 
                      : "border-transparent bg-[#f5f5f5] hover:bg-[#eeeeee] text-black/60";
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={state.submitted}
                      onClick={() => handleSelect(q.id, option)}
                      className={buttonClass}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                        isSelected ? 'bg-white/20' : 'bg-black/5'
                      }`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {state.submitted && isSelected && (
                        isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {state.submitted && (
                <div className={`mt-4 flex items-center gap-2 text-sm font-bold ${isAnswerCorrect(q.id) ? 'text-emerald-600' : 'text-red-600'}`}>
                  {isAnswerCorrect(q.id) ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Chính xác!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>Sai rồi. Đáp án đúng là: {q.correctAnswer}</span>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 flex items-center justify-between gap-4">
          {currentPart === 1 ? (
            <div />
          ) : (
            <button 
              onClick={() => {
                setCurrentPart(1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-black/60 font-bold hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Phần trước
            </button>
          )}

          {currentPart === 1 ? (
            <button 
              onClick={() => {
                setCurrentPart(2);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl border border-black/5 font-bold hover:bg-[#fcfcfc] transition-colors shadow-sm"
            >
              Phần tiếp theo
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            !state.submitted && (
              <button 
                onClick={handleSubmit}
                className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
              >
                Nộp bài tập
              </button>
            )
          )}
        </div>
      </main>

      <footer className="max-w-4xl mx-auto px-4 py-12 text-center text-black/20 text-sm font-medium">
        &copy; 2024 Collocation Master • Luyện thi vào lớp 10
      </footer>
    </div>
  );
}
