import React, { useState } from 'react';
import { X, Check, Copy, ExternalLink, Database, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { SheetsStatus } from '../types';

interface SheetsSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  status: SheetsStatus | null;
  onRefreshStatus: () => void;
}

export const SheetsSetupModal: React.FC<SheetsSetupModalProps> = ({
  isOpen,
  onClose,
  status,
  onRefreshStatus,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, keyName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyName);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const columnsList = [
    'Submission Date & Time',
    'Full Name',
    'Email Address',
    'Phone Number',
    'Subject',
    'Message',
    'Source',
    'Submission Status',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 flex items-start justify-between bg-zinc-900/50">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <span className="text-xs uppercase tracking-widest text-indigo-300 font-mono-code">
                Integration Architecture
              </span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white">
              Google Sheets API Integration Guide
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Secure server-side submission pipeline storing contact inquiries directly into your spreadsheet.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Connection Status Box */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {status?.isConfigured ? (
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <ShieldAlert className="w-5 h-5" />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-white">
                  {status?.isConfigured 
                    ? 'Google Sheets API Connected & Active' 
                    : 'Configuration Needed in Environment'}
                </p>
                <p className="text-xs text-zinc-400">
                  {status?.isConfigured
                    ? `Linked to Sheet ID: ${status.sheetIdMasked || 'Active'}`
                    : 'Add credentials to .env or Vercel Environment Variables'}
                </p>
              </div>
            </div>

            <button
              onClick={onRefreshStatus}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Verify Status</span>
            </button>
          </div>

          {/* Required Sheet Header Columns */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs uppercase tracking-wider text-zinc-300 font-mono-code font-semibold">
                Required Spreadsheet Columns (Row 1 of Sheet1)
              </h4>
              <button
                onClick={() => copyToClipboard(columnsList.join('\t'), 'columns')}
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-mono-code cursor-pointer"
              >
                {copiedKey === 'columns' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'columns' ? 'Copied' : 'Copy All Headers'}</span>
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {columnsList.map((col, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-xs text-zinc-300 font-mono-code flex items-center gap-2">
                  <span className="text-zinc-500 text-[10px]">{idx + 1}.</span>
                  <span className="truncate">{col}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6-Step Setup Instructions */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-wider text-zinc-300 font-mono-code font-semibold">
              Step-by-Step Production Setup
            </h4>

            <ol className="space-y-4 text-xs sm:text-sm text-zinc-300">
              <li className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-1">
                <span className="font-semibold text-white block">1. Create Google Cloud Project & Enable API</span>
                <p className="text-zinc-400 text-xs">
                  Go to <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline">Google Cloud Console</a>, create a project (e.g. "Usman-Portfolio"), and enable the <strong>Google Sheets API</strong> in APIs & Services.
                </p>
              </li>

              <li className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-1">
                <span className="font-semibold text-white block">2. Create Service Account & Download Key</span>
                <p className="text-zinc-400 text-xs">
                  In <em>APIs & Services &gt; Credentials</em>, click <strong>Create Credentials &gt; Service Account</strong>. Once created, click on the service account, go to the <strong>Keys</strong> tab, click <strong>Add Key &gt; Create new key (JSON)</strong>, and download the JSON file.
                </p>
              </li>

              <li className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-1">
                <span className="font-semibold text-white block">3. Create Google Spreadsheet & Share with Service Account</span>
                <p className="text-zinc-400 text-xs">
                  Create a new sheet at <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline">sheets.new</a>. Paste the 8 column headers in Row 1. Click <strong>Share</strong> and add your service account email (from the JSON file) as <strong>Editor</strong>.
                </p>
              </li>

              <li className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-2">
                <span className="font-semibold text-white block">4. Configure Environment Variables</span>
                <p className="text-zinc-400 text-xs">
                  Add the following keys to your local <code>.env</code> file or Vercel dashboard:
                </p>
                <div className="p-3 rounded-lg bg-zinc-950 font-mono-code text-[11px] text-zinc-300 space-y-1 border border-white/5">
                  <p>GOOGLE_SERVICE_ACCOUNT_EMAIL="your-service-account@project.iam.gserviceaccount.com"</p>
                  <p>GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"</p>
                  <p>GOOGLE_SHEET_ID="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"</p>
                </div>
              </li>

              <li className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-1">
                <span className="font-semibold text-white block">5. Vercel Deployment</span>
                <p className="text-zinc-400 text-xs">
                  When importing the repository into Vercel, navigate to <strong>Project Settings &gt; Environment Variables</strong>, paste the three variables above, and trigger deployment.
                </p>
              </li>
            </ol>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-white/10 bg-zinc-900/60 flex items-center justify-between">
          <span className="text-xs text-zinc-500 font-mono-code">
            Backend Endpoint: /api/contact
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
};
