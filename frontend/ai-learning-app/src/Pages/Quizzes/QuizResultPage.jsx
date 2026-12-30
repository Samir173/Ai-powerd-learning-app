
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  BookOpen,
} from "lucide-react";
import toast from "react-hot-toast";

import quizService from "../../services/quizService";
import Spinner from "../../components/common/Spinner";

const QuizResultPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await quizService.getQuizResults(quizId);
        setResults(response.data);
      } catch (error) {
        toast.error(error.message || "Failed to fetch quiz results.");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    if (quizId) {
      fetchResults();
    }
  }, [quizId, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (!results) return null;

  const { quiz, results: detailedResults } = results;
  const score = quiz?.score ?? 0;
  const totalQuestions = detailedResults?.length || 0;
  const correctCount =
    detailedResults?.filter((item) => item.isCorrect).length || 0;
  const incorrectCount = totalQuestions - correctCount;

  const getScoreBadge = () => {
    if (score >= 80) {
      return {
        label: "Excellent Work!",
        color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      };
    }
    if (score >= 60) {
      return {
        label: "Good Job!",
        color: "text-amber-600 bg-amber-50 border-amber-200",
      };
    }
    return {
      label: "Keep Practicing!",
      color: "text-rose-600 bg-rose-50 border-rose-200",
    };
  };

  const badge = getScoreBadge();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Navigation */}
      <div className="sticky top-4 z-10">
        <Link
          to={
            quiz?.documentId
              ? `/documents/${quiz.documentId}`
              : "/documents"
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          Back to Document
        </Link>
      </div>

      {/* Score Summary Card */}
      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl shadow-xl shadow-slate-200/50 p-8 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 text-emerald-600">
          <Trophy className="w-8 h-8" strokeWidth={2} />
        </div>

        <div className="space-y-2">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${badge.color}`}
          >
            {badge.label}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            {score}% Score
          </h1>
          <p className="text-sm text-slate-500">
            {quiz?.title || "Quiz Results Summary"}
          </p>
        </div>

        {/* Stats Pills */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-2">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60">
            <p className="text-xs text-slate-500 font-medium">Total</p>
            <p className="text-lg font-bold text-slate-900">{totalQuestions}</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/60">
            <p className="text-xs text-emerald-700 font-medium">Correct</p>
            <p className="text-lg font-bold text-emerald-700">{correctCount}</p>
          </div>
          <div className="p-3 rounded-2xl bg-rose-50/70 border border-rose-200/60">
            <p className="text-xs text-rose-700 font-medium">Incorrect</p>
            <p className="text-lg font-bold text-rose-700">{incorrectCount}</p>
          </div>
        </div>
      </div>

      {/* Detailed Question Breakdown */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Detailed Review
        </h2>

        {detailedResults?.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 shrink-0 mt-0.5">
                  Q{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-slate-900 leading-snug">
                  {item.question}
                </h3>
              </div>

              {item.isCorrect ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Correct
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 shrink-0">
                  <XCircle className="w-3.5 h-3.5" />
                  Incorrect
                </span>
              )}
            </div>

            {/* Options List */}
            <div className="space-y-2 pl-0 sm:pl-9">
              {item.options?.map((option, optIdx) => {
                const isCorrectOption = option === item.correctAnswer;
                const isUserChoice = option === item.selectedAnswer;

                let optionStyle =
                  "border-slate-200 bg-slate-50/50 text-slate-600";
                if (isCorrectOption) {
                  optionStyle =
                    "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium";
                } else if (isUserChoice && !item.isCorrect) {
                  optionStyle =
                    "border-rose-400 bg-rose-50 text-rose-900 font-medium";
                }

                return (
                  <div
                    key={optIdx}
                    className={`p-3 rounded-xl border text-sm flex items-center justify-between gap-3 ${optionStyle}`}
                  >
                    <span>{option}</span>
                    {isCorrectOption && (
                      <span className="text-xs font-semibold text-emerald-700 shrink-0">
                        Correct Answer
                      </span>
                    )}
                    {isUserChoice && !item.isCorrect && (
                      <span className="text-xs font-semibold text-rose-700 shrink-0">
                        Your Answer
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Explanation Box */}
              {item.explanation && (
                <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                  <BookOpen className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-slate-800">
                      Explanation:{" "}
                    </span>
                    {item.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizResultPage;
