import { Link } from 'react-router-dom';
import { Mail, Phone} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 border-t border-gray-800 mt-0 w-full font-sans relative z-10 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-left">
        <div className="flex flex-col">
          <h4 className="text-white font-bold mb-3 text-sm">About</h4>
          <p className="text-xs leading-relaxed">TexSum uses AI to condense long articles into short, readable insights instantly.</p>
        </div>
         <div className="flex flex-col">
          <h4 className="text-white font-bold mb-3 text-sm">Features</h4>
          <ul className="text-xs space-y-2 list-none p-0">
            <li><Link to="/" className="hover:text-teal-400 text-white transition-colors">Home</Link></li>
            <li><Link to="/summarize" className="hover:text-teal-400 transition-colors text-white">AI Summarizer</Link></li>
            <li><Link to="/translate" className="hover:text-teal-400 text-white transition-colors">AI Translator</Link></li>
            {/* <li><Link to="/pricing" className="hover:text-teal-400 text-white transition-colors">Pricing</Link></li> */}
          </ul>
        </div>
          <div className="flex flex-col">
          <h4 className="text-white font-bold mb-3 text-sm">Contact</h4>
          <ul className="text-xs space-y-2 list-none p-0">
            <li className="flex items-center gap-2">
              <Mail size={14} />
              <span>singhalk1805@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} />
              <span>+91 7742377476</span>
            </li>
            <li><a href="#" className="text-cyan-500 hover:underline text-xs">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="flex flex-col">
          <h4 className="text-white font-bold mb-3 text-sm">Mission</h4>
          <p className="text-xs italic text-cyan-400">
            "Unlocking the world's knowledge by turning complex, multi-language documents into clear, concise insights"
          </p>
        </div>
      </div>

      <div className="text-center text-xs mt-10 text-gray-600 border-t border-gray-900 pt-5 dark:text-gray-400">
        © 2026 TexSum AI. All rights reserved.
      </div>
    </footer>
  );
}