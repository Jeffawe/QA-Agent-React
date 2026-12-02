import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export const UNDERSTUDY_URL = 'https://understudy.jeffawe.dev/';

interface RetiredModalProps {
  onClose: () => void;
}

const RetiredModal: React.FC<RetiredModalProps> = ({ onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="retired-modal-title"
        className="bg-white rounded-lg shadow-xl max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <div className="p-6">
          <h2 id="retired-modal-title" className="text-2xl font-bold text-gray-900 mb-3 pr-8">
            QA Agent has been retired
          </h2>
          <p className="text-gray-600 mb-3 leading-relaxed">
            QA Agent is no longer available for testing. It has been replaced by
            Understudy, which runs end-to-end tests of your web apps.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Head over to Understudy to try out e2e tests.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={UNDERSTUDY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-teal-400 hover:bg-teal-500 text-blue-900 font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Try Understudy
              <ArrowRight className="w-5 h-5" />
            </a>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetiredModal;
