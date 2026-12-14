'use client';

import { useState } from 'react';

export default function VideoPlayer({ url, label }: { url: string; label: string }) {
 const [failed, setFailed] = useState(false);
 return <>
  <video aria-label={label} src={url} controls playsInline preload="metadata"
   onError={() => setFailed(true)} onCanPlay={() => setFailed(false)}
   style={{display:'block',width:'100%',maxHeight:'70vh',background:'#111',borderRadius:16}}>
    Your browser doesn’t support inline video.
  </video>
  {failed && <div role="status" style={{marginTop:12,lineHeight:1.5}}>
   <p>Couldn’t play this clip. Reload to refresh the video link, or open the file in your browser.</p>
   <button type="button" onClick={() => window.location.reload()}>Reload video</button>{' '}
   <a href={url} style={{color:'#e1deff'}}>Open video file</a>
  </div>}
 </>;
}
