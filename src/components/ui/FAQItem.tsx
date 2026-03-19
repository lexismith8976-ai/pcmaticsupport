import { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        className="w-full text-left p-6 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold pr-8">{question}</h3>
          <span className="text-2xl text-blue-500">
            {isOpen ? '−' : '+'}
          </span>
        </div>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-gray-600">
          {answer}
          <div className="mt-4">
            <a 
              href="https://getchatsupport.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Need more help? Contact support →
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQItem;