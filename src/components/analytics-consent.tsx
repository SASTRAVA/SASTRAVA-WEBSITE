"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

export function AnalyticsConsent({ measurementId }: { measurementId?: string }) {
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sastrava-analytics-consent");
      if (saved === "accepted" || saved === "declined") setConsent(saved);
    } catch { /* Storage may be disabled. */ }
  }, []);
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId)) return null;
  function choose(value: "accepted" | "declined") {
    try { localStorage.setItem("sastrava-analytics-consent", value); } catch { /* Keep this choice in memory. */ }
    if (consent === "accepted" && value === "declined") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
    }
    setConsent(value);
    setSettingsOpen(false);
  }
  return (
    <>
      {consent === "accepted" && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
        <Script id="sastrava-ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}',{send_page_view:true});`}</Script>
      </>}
      {(!consent || settingsOpen) && <aside aria-label="Analytics preferences" style={{position:"fixed",bottom:12,right:12,zIndex:1000,maxWidth:360,padding:18,background:"#fff",color:"#17232b",border:"1px solid #b8c9c9",borderRadius:12,boxShadow:"0 4px 24px #0002"}}>
        <p>May we use analytics to understand how visitors use this website?</p>
        <div style={{display:"flex",gap:12,marginTop:12}}>
          <button className="button button-primary" onClick={() => choose("accepted")}>Allow analytics</button>
          <button className="button button-outline" onClick={() => choose("declined")}>Decline</button>
        </div>
      </aside>}
      {consent && <button className="text-link" onClick={() => setSettingsOpen(true)} style={{position:"fixed",bottom:4,left:8,zIndex:999,background:"#fff",padding:"4px 8px",borderRadius:6}}>Analytics settings</button>}
    </>
  );
}
