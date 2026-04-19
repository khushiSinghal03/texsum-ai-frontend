// // src/pages/Pricing.tsx
// import { useState } from 'react';
// import { Sparkles, Zap, Crown, Check } from 'lucide-react';

// type PlanId = 'free' | 'pro' | 'enterprise';

// const Pricing = () => {
//   const [selectedPlan, setSelectedPlan] = useState<PlanId>('pro');

//   const baseCardClass =
//     'relative flex flex-col rounded-2xl border bg-white dark:bg-[#1e293b]/50 shadow-sm p-6 cursor-pointer transition transform hover:-translate-y-1 hover:shadow-lg border-slate-200 dark:border-white/10 transition-colors duration-300';

//   const getCardClasses = (plan: PlanId) => {
//     const isSelected = selectedPlan === plan;
//     return (
//       baseCardClass +
//       ' ' +
//       (isSelected
//         ? ' border-teal-500 dark:border-teal-500 ring-2 ring-teal-500/30'
//         : '')
//     );
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] pt-24 pb-16 px-4 transition-colors duration-300">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-10">
//           <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//             Pricing Plans
//           </h1>
//           <p className="mt-3 text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto transition-colors duration-300">
//             Select the perfect plan for your needs. All plans include a 14-day
//             free trial.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//           {/* Free */}
//           <div
//             className={getCardClasses('free')}
//             onClick={() => setSelectedPlan('free')}
//           >
//             <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-teal-600">
//               <Sparkles size={20} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//               Free
//             </h2>

//             <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//               Get started with essential features.
//             </p>

//             <div className="mt-4">
//               <span className="text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//                 $0
//               </span>
//               <span className="ml-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//                 /month
//               </span>
//             </div>

//             <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Up to 5,000 words per month</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Basic summarization tools</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Standard translation support</span>
//               </li>
//             </ul>

//             <button
//               type="button"
//               className="mt-6 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#1e293b] py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors duration-300"
//             >
//               Get Started
//             </button>
//           </div>

//           {/* Professional */}
//           <div
//             className={getCardClasses('pro')}
//             onClick={() => setSelectedPlan('pro')}
//           >
//             <div className="absolute -top-3 inset-x-0 flex justify-center">
//               <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#008080] to-[#00cccc] px-3 py-1 text-xs font-semibold text-white shadow-md">
//                 Most Popular
//               </span>
//             </div>

//             <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,128,128,0.08)] dark:bg-teal-900/40 text-teal-700">
//               <Zap size={20} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//               Professional
//             </h2>

//             <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//               For power users and professionals.
//             </p>

//             <div className="mt-4">
//               <span className="text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//                 $9
//               </span>
//               <span className="ml-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//                 /month
//               </span>
//             </div>

//             <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Up to 100,000 words per month</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Advanced AI summarization & translation</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Priority processing and higher limits</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Access to upcoming beta features</span>
//               </li>
//             </ul>

//             {/* Keep gradient CTA same for light mode; works well on dark too */}
//             <button
//               type="button"
//               className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#008080] to-[#00cccc] py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl active:scale-[0.98] transition"
//             >
//               Start Free Trial
//             </button>
//           </div>

//           {/* Enterprise */}
//           <div
//             className={getCardClasses('enterprise')}
//             onClick={() => setSelectedPlan('enterprise')}
//           >
//             <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-teal-600">
//               <Crown size={20} />
//             </div>

//             <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//               Enterprise
//             </h2>

//             <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//               Custom solutions for teams and businesses.
//             </p>

//             <div className="mt-4">
//               <span className="text-3xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300">
//                 Custom
//               </span>
//               <span className="ml-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-300">
//                 pricing
//               </span>
//             </div>

//             <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-300">
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Unlimited usage with SLA guarantees</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Team workspaces and admin controls</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Dedicated account manager & support</span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <Check className="mt-[2px] h-4 w-4 text-teal-600" />
//                 <span>Custom integrations & onboarding</span>
//               </li>
//             </ul>

//             <button
//               type="button"
//               className="mt-6 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#1e293b] py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors duration-300"
//             >
//               Contact Sales
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Pricing;