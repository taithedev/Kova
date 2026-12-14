export default function Home() {
 return <main style={{maxWidth:640,margin:'10vh auto',padding:'clamp(20px,6vw,40px)',lineHeight:1.6}}>
  <p style={{color:'#a5a5ae',fontSize:14,letterSpacing:'.14em'}}>KOVA</p>
  <h1 style={{fontSize:'clamp(2rem,9vw,4rem)',lineHeight:1.05,margin:'0 0 1rem'}}>Watch what friends share.</h1>
  <p style={{color:'#d1d1da'}}>Open a Kova video link to watch an approved public clip in your browser. Private clips aren’t available on the web.</p>
  <p style={{marginTop:'2rem',color:'#a5a5ae'}}>Developers: <a style={{color:'#e1deff',textUnderlineOffset:4}} href="/api/health">Kova API health</a></p>
 </main>;
}
