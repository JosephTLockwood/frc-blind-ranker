import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function RoundHeader({ roundName, onContinue }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`fixed inset-0 bg-bg/95 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}>
      <div className="animate-in text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-50 mb-6">{roundName}</h2>
        <button
          onClick={onContinue}
          className="bg-accent hover:bg-accent-hover text-slate-950 font-medium py-2.5 px-6 rounded-lg text-sm transition-colors inline-flex items-center gap-2"
        >
          Continue Picking
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
