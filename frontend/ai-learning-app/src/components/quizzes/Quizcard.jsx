
import { Link } from "react-router-dom";
import { Play, BarChart2, Trash2, Award } from "lucide-react";
import moment from "moment";

const QuizCard = ({ quiz, index, onDelete }) => {
  const isCompleted = quiz?.userAnswers?.length > 0;
  const displayTitle =
    quiz?.title && !quiz.title.endsWith(" Quiz")
      ? quiz.title
      : `Quiz ${index + 1}`;
  return (
    <div className="group relative bg-white/80 backdrop-blur-xl border-2 border-slate-200 hover:border-emerald-300 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/10 flex flex-col justify-between">
      {/* Delete Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(quiz);
        }}
        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Delete quiz"
      >
        <Trash2 className="w-4 h-4" strokeWidth={2} />
      </button>

      {/* Top Info */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pr-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <Award className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Score: {quiz?.score ?? 0}%</span>
          </div>
        </div>

        <div>
          <h4
            className="text-base font-semibold text-slate-900 line-clamp-1"
            title={displayTitle}
          >
            {displayTitle}
          </h4>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">
            Created {moment(quiz?.createdAt).format("MMM D, YYYY")}
          </p>
        </div>

        {/* Question Count Pill */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700">
            {quiz?.questions?.length || 0}{" "}
            {quiz?.questions?.length === 1 ? "Question" : "Questions"}
          </span>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6">
        {isCompleted ? (
          <Link
            to={`/quizzes/${quiz._id}/results`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 h-11 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-all duration-200"
          >
            <BarChart2 className="w-4 h-4" strokeWidth={2} />
            View Results
          </Link>
        ) : (
          <Link
            to={`/quizzes/${quiz._id}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 h-11 bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 active:scale-95"
          >
            <Play className="w-4 h-4" strokeWidth={2} />
            Start Quiz
          </Link>
        )}
      </div>
    </div>
  );
};

export default QuizCard;