'use client';

import { useState } from 'react';

export default function VideoPlayer({ url, label }: { url: string | null; label: string }) {
 const [failed, setFailed] = useState(false);
 const [shareUrl, setShareUrl] = useState('');
 const [shareStatus, setShareStatus] = useState('');
 async function copyWatchLink() {
  const link = new URL(window.location.pathname, window.location.origin).href;
  try {
   await navigator.clipboard.writeText(link);
   setShareUrl('');
   setShareStatus('Public watch link copied.');
  } catch {
   setShareUrl(link);
   setShareStatus('Copy the public watch link from the field below.');
  }
 }
 return <>
  {url && <video aria-label={label} src={url} controls playsInline preload="metadata"
   onError={() => setFailed(true)} onCanPlay={() => setFailed(false)}
   style={{display:'block',width:'100%',maxHeight:'70vh',background:'#111',borderRadius:16}}>
    Your browser doesn’t support inline video.
  </video>}
  {!url && <div role="status" style={{marginTop:12,lineHeight:1.5}}>
   <p>The video file is temporarily unavailable. You can still share this watch page.</p>
   <button type="button" onClick={() => window.location.reload()}>Retry video</button>
  </div>}
  {url && failed && <div role="status" style={{marginTop:12,lineHeight:1.5}}>
   <p>Couldn’t play this clip. Reload to refresh the video link, or open the file in your browser.</p>
   <button type="button" onClick={() => window.location.reload()}>Reload video</button>{' '}
   <a href={url} style={{color:'#e1deff'}}>Open video file</a>
  </div>}
  <div style={{marginTop:16,lineHeight:1.6}}>
   <button type="button" onClick={copyWatchLink} style={{minHeight:44,padding:'0 14px'}}>Copy public watch link</button>
   <span role="status" style={{display:'block'}}>{shareStatus}</span>
   {shareUrl && <input aria-label="Public watch link" value={shareUrl} readOnly
    onFocus={event=>event.currentTarget.select()} style={{display:'block',width:'100%',boxSizing:'border-box'}} />}
  </div>
 </>;
}
