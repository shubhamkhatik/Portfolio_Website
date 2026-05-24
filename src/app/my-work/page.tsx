"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  RefreshCw,
  Info,
  ShieldAlert
} from "lucide-react";
import { bio } from "@/constants/resume-data";

export default function MyWorkPage() {
  const [iframeLoading, setIframeLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [useProxy, setUseProxy] = useState(true); // Default to true to bypass Notion's X-Frame-Options block

  const rawNotionUrl = bio.notionUrl;
  const proxyUrl = `https://notion-iframe.com/notion-iframe.php?notion_url=${encodeURIComponent(rawNotionUrl)}`;
  const actualEmbedUrl = useProxy ? proxyUrl : rawNotionUrl;

  useEffect(() => {
    // Avoid calling setState synchronously inside an effect to prevent
    // cascading renders. Defer updates to the next macrotask.
    const id = window.setTimeout(() => {
      setIframeLoading(true);
      setIframeError(false);
    }, 0);

    return () => window.clearTimeout(id);
  }, [useProxy]);

  return (
    <div className="min-h-screen m-20 bg-background flex flex-col relative z-50">
      {/* Top Navbar Header */}
      <header className="h-16 border-b border-glass-border glass flex items-center justify-between px-4 sm:px-6 relative z-10 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-foreground-muted hover:text-foreground hover:bg-glass-bg transition-all text-sm font-medium"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          <div className="h-4 w-px bg-glass-border" />
          
        </div>

        {/* Title */}
        <div className="hidden md:flex items-center gap-1.5 text-sm text-foreground font-semibold">
          <span>use Direct mode</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={rawNotionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all text-xs sm:text-sm font-medium"
          >
            <span>Open in Notion</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative w-full bg-background flex flex-col px-4 sm:px-6 md:px-8 py-6 gap-4 overflow-y-auto">
        <div className="max-w-5xl w-full mx-auto flex flex-col gap-4">
          
          {/* Controls & Compatibility Settings */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white/4 border border-glass-border px-4 py-3 rounded-2xl glass">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-foreground-muted">
              <Info size={16} className="text-accent shrink-0" />
              <span>Notion pages block direct frame loading. Compatibility Mode is active by default.</span>
            </div>
            
            {/* Embed Toggles */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end text-xs shrink-0">
              <span className="text-foreground-muted font-medium">Embed Mode:</span>
              <div className="flex bg-white/4 border border-glass-border p-0.5 rounded-lg">
                <button
                  onClick={() => setUseProxy(true)}
                  className={`px-2.5 py-1 rounded-md transition-all font-semibold ${
                    useProxy
                      ? "bg-accent/20 text-accent border border-accent/10"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  Compatibility
                </button>
                <button
                  onClick={() => setUseProxy(false)}
                  className={`px-2.5 py-1 rounded-md transition-all font-semibold ${
                    !useProxy
                      ? "bg-accent/20 text-accent border border-accent/10"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  Direct
                </button>
              </div>
            </div>
          </div>

          {/* Mac-Style Window Frame Container */}
          <div className="w-full bg-[#181818] border border-glass-border rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[78vh]">
            {/* Window Title Bar */}
            <div className="h-10 bg-[#222222] border-b border-[#2d2d2d] flex items-center px-4 justify-between select-none shrink-0">
              {/* Left: Window Action Buttons */}
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
              </div>
              
              {/* Center: Window Title URL */}
              <div className="text-xs text-foreground-muted bg-black/25 px-4 py-1 rounded-md max-w-sm truncate border border-white/2">
                {useProxy ? "🔒 notion-iframe-proxy-secure" : "🌐 thorn-pansy-71b.notion.site"}
              </div>

              {/* Right: Security Badge / indicator */}
              <div className="flex items-center gap-1 text-[10px] text-green-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="hidden sm:inline">Active</span>
              </div>
            </div>

            {/* Window Body (Iframe space) */}
            <div className="flex-1 relative w-full bg-[#191919]">
              {/* Faux Notion Skeleton Loader */}
              {iframeLoading && (
                <div className="absolute inset-0 z-20 flex bg-[#191919]">
                  {/* Sidebar Skeleton (Desktop only) */}
                  <div className="hidden md:flex flex-col w-60 border-r border-[#2f2f2f] p-4 space-y-6 shrink-0 bg-[#202020]">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-[#373737]" />
                      <div className="h-4 w-28 bg-[#373737] rounded" />
                    </div>
                    <div className="space-y-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded bg-[#373737]" />
                          <div className="h-3 w-32 bg-[#373737] rounded" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Document Skeleton */}
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Fake Cover */}
                    <div className="h-40 w-full bg-linear-to-r from-accent/10 via-accent-secondary/5 to-accent-blue/10 relative" />
                    
                    {/* Fake Page Body */}
                    <div className="flex-1 max-w-4xl w-full mx-auto px-8 md:px-16 pt-12 space-y-8 animate-pulse">
                      {/* Fake Floating Icon */}
                      <div className="w-20 h-20 rounded-2xl bg-[#2a2a2a] -mt-24 border-4 border-[#191919] flex items-center justify-center">
                        <div className="w-10 h-10 rounded bg-[#373737]" />
                      </div>

                      {/* Fake Page Title */}
                      <div className="h-9 w-2/3 bg-[#2a2a2a] rounded-lg mt-4" />

                      {/* Fake Notion Properties */}
                      <div className="border-t border-b border-[#2f2f2f] py-4 my-6 space-y-3">
                        <div className="flex gap-8">
                          <div className="w-24 h-4 bg-[#2a2a2a] rounded" />
                          <div className="w-32 h-4 bg-[#2a2a2a] rounded" />
                        </div>
                        <div className="flex gap-8">
                          <div className="w-24 h-4 bg-[#2a2a2a] rounded" />
                          <div className="w-44 h-4 bg-[#2a2a2a] rounded" />
                        </div>
                      </div>

                      {/* Fake Content Blocks */}
                      <div className="space-y-4">
                        <div className="h-4 w-full bg-[#2a2a2a] rounded" />
                        <div className="h-4 w-5/6 bg-[#2a2a2a] rounded" />
                        <div className="h-4 w-4/5 bg-[#2a2a2a] rounded" />
                        <div className="h-24 w-full bg-[#2a2a2a]/40 rounded-xl mt-6 border border-[#2f2f2f]" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Real Iframe */}
              <iframe
                src={actualEmbedUrl}
                className={`w-full h-full border-0 transition-opacity duration-500 ${
                  iframeLoading ? "opacity-0" : "opacity-100"
                }`}
                onLoad={() => setIframeLoading(false)}
                onError={() => setIframeError(true)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />

              {/* Iframe Load Error Display */}
              {iframeError && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background px-4 text-center">
                  <div className="max-w-md p-6 glass rounded-2xl border border-glass-border">
                    <ShieldAlert className="mx-auto text-red-400 mb-3" size={40} />
                    <h2 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                      Frame Connection Blocked
                    </h2>
                    <p className="text-foreground-muted text-sm mb-5 leading-relaxed">
                      Notion has blocked the iframe load due to browser CSP policy. Please enable **Compatibility Mode** in the settings bar above or open the document directly.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => {
                          setUseProxy(true);
                          setIframeLoading(true);
                          setIframeError(false);
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent text-white hover:bg-accent-secondary transition-all text-sm font-medium shadow-lg"
                      >
                        <RefreshCw size={14} className="animate-spin" />
                        Use Compatibility Mode
                      </button>
                      <a
                        href={rawNotionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-glass-border text-foreground hover:bg-white/10 transition-all text-sm font-medium"
                      >
                        Open Directly
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
