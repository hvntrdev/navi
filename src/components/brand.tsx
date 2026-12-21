export function Mark(){
return <svg className="mark" aria-hidden viewBox="0 0 40 40" fill="currentColor"><path d="M2 15 36 2Q39 1 38 4L25 38Q24 40 22 37L17 23 3 18Q0 17 2 15Z"/></svg>
}
export function Brand(){
return <span className="brand"><Mark/>navi.</span>
}
export function Home(){return <a href="/" aria-label="Navi home"><Brand/></a>}
