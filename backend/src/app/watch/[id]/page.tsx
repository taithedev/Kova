import VideoPlayer from './video-player';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { signedRead } from '@/lib/media';
type Props = { params: Promise<{ id: string }> };
export default async function WatchPage({ params }: Props) {
 const { id } = await params;
 if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)) notFound();
 const rows = await db()`SELECT v.caption, v.video_key, p.handle FROM videos v
 JOIN profiles p ON p.id=v.author_id
 WHERE v.id=${id}::uuid AND v.status='approved' AND v.visibility='public'
 AND p.is_private=false AND p.disabled_at IS NULL LIMIT 1`;
 if (!rows.length) notFound();
 const video = rows[0];
 const author = '@'+String(video.handle);
 const caption = String(video.caption ?? '').trim();
 let url: string | null = null;
 if (typeof video.video_key === 'string' && video.video_key.trim()) {
  try { url = await signedRead(video.video_key); }
  catch { /* Keep this approved public watch page shareable during media outages. */ }
 }
 return <main style={{minHeight:'100vh',background:'#070707',color:'#fff',fontFamily:'system-ui,sans-serif',display:'grid',placeItems:'center',padding:24}}>
  <article style={{width:'100%',maxWidth:460}}>
    <h1 style={{fontWeight:900,letterSpacing:'-.06em'}}>KOVA <span style={{fontSize:15,color:'#888',fontWeight:400}}>WATCH</span></h1>
    <VideoPlayer url={url} label={`Video by ${author}`} />
    {caption && <p style={{fontSize:18,lineHeight:1.4,overflowWrap:'anywhere',whiteSpace:'pre-wrap'}}>{caption}</p>}
    <p style={{color:'#aaa',overflowWrap:'anywhere'}}>{author}</p>
    <p style={{fontSize:12,color:'#888'}}>Only approved public videos appear here.</p>
  </article>
 </main>;
}
