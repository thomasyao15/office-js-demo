"use client";

export const BusinessRequirements: React.FC = () => {
  return (
    <div className="business-requirements bg-slate-50 border-r border-gray-300 w-80 h-full flex flex-col shadow-sm">
      <div className="bg-slate-700 text-white p-4">
        <h2 className="text-lg font-semibold">Business Requirements</h2>
        <p className="text-sm text-slate-300 mt-1">Project specifications</p>
      </div>

      <div className="flex-1 p-4 overflow-y-auto text-sm">
        <div className="space-y-4">
          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">
              1. Deployment Environment
            </h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Must live inside Microsoft Word</li>
              <li>• Minimize workflow friction</li>
              <li>• Reduce learning curve burden</li>
            </ul>
          </div>

          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">
              2. Ease of Use
            </h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Target: non-technical users</li>
              <li>• Single button / max 2 clicks</li>
              <li>• No user configuration required</li>
            </ul>
          </div>

          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">
              3. Content Polishing
            </h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Clearer, more concise language</li>
              <li>• Section-specific prompts</li>
              <li>• Template structure awareness</li>
            </ul>
            <div className="mt-2 text-xs text-slate-500 bg-slate-100 p-2 rounded">
              <strong>Workflow:</strong> Parse sections → LLM processing →
              Return revised content
            </div>
          </div>

          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">4. Formatting</h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Preserve original formatting</li>
              <li>• Maintain styles & numbering</li>
              <li>• No manual reformatting needed</li>
            </ul>
          </div>

          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">
              5. Word API Integration
            </h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Document length validation</li>
              <li>• Heading structure checks</li>
              <li>• Mandatory section presence</li>
              <li>• Clear, actionable feedback</li>
            </ul>
          </div>

          <div className="requirement-section">
            <h3 className="font-semibold text-slate-800 mb-2">6. Automation</h3>
            <ul className="text-slate-600 space-y-1 ml-2">
              <li>• Minimal user intervention</li>
              <li>• Multi-section processing</li>
              <li>• Single automated run</li>
              <li>• User-friendly error handling</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 p-3">
        <div className="text-xs text-slate-500 text-center">
          Requirements v1.0 | Board Paper Optimization
        </div>
      </div>
    </div>
  );
};
