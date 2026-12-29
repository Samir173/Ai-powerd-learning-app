import { useState } from "react";
import { useParams } from "react-router-dom";
import { Sparkles, BookOpen, Lightbulb } from "lucide-react";
import aiService from "../../../services/aiService";
import toast from "react-hot-toast";
import MarkdownRenderer from "../../common/MarkdownRenderer";
import Modal from "../../common/Modal";

const AIActions = () => {
  const { id: documentId } = useParams();
  const [loadingAction, setLoadingAction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [concept, setConcept] = useState("");

  const handleGenerateSummary = async () => {
    setLoadingAction("summary");
    try {
      const response = await aiService.generateSummary(documentId);
      setModalTitle("Document Summary");
      setModalContent(response.data?.summary || response.summary || response.data);
      setIsModalOpen(true);
    } catch (error) {
      toast.error("Failed to generate summary.");
      console.error(error);
    } finally {
      setLoadingAction(null);
    }
  };
  const handleExplainConcept = async (e) => {
    e.preventDefault();
    if (!concept.trim()) {
      toast.error("Please enter a concept to explain.");
      return;
    }

    setLoadingAction("explain");
    try {
      const response = await aiService.explainConcept(documentId, concept);
      setModalTitle(`Explanation: ${concept}`);
      setModalContent(response.data?.explanation || response.explanation || response.data);
      setIsModalOpen(true);
      setConcept("");
    } catch (error) {
      toast.error("Failed to explain concept.");
      console.error(error);
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/25 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">AI Assistant</h3>
          <p className="text-xs text-slate-500">
            Powered by advanced AI to boost your learning
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Generate Summary Card */}
        <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Generate Summary
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Get a concise summary of the entire document.
              </p>
            </div>
          </div>

          <button
            onClick={handleGenerateSummary}
            disabled={loadingAction === "summary"}
            className="px-4 py-2 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold shadow-md hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {loadingAction === "summary" ? "Generating..." : "Summarize"}
          </button>
        </div>

        {/* Explain Concept Card */}
        <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Explain a Concept
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Enter a topic or concept from the document to get a detailed explanation.
              </p>
            </div>
          </div>

          <form onSubmit={handleExplainConcept} className="flex gap-2">
            <input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="e.g., 'React Hooks' or 'Photosynthesis'"
              className="flex-1 px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              disabled={loadingAction === "explain"}
            />
            <button
              type="submit"
              disabled={loadingAction === "explain" || !concept.trim()}
              className="px-4 py-2 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold shadow-md hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {loadingAction === "explain" ? "Explaining..." : "Explain"}
            </button>
          </form>
        </div>
      </div>


      {/* Result Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
      >
        <div className="max-h-[60vh] overflow-y-auto prose prose-sm max-w-none prose-slate">
          <MarkdownRenderer content={modalContent} />
        </div>
      </Modal>
    </div>
  );
}

export default AIActions