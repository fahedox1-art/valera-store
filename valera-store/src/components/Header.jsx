import React from 'react'

export default function Header(){
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="logo" href="/index.html">
          <img src="https://res.cloudinary.com/dcsqyanvv/image/upload/v1771713194/bqqbaklevz1vj0l1noew.png" alt="Valera logo" className="logo-img" onError={(e)=>{ e.currentTarget.style.display = 'none'; }} />
          <span style={{color: 'var(--gold)', fontWeight:700, letterSpacing:'0.6px'}}>VALERA</span>
        </a>
        <nav className="nav">
          <a href="/index.html">Home</a>
          <a href="/index.html#about">About</a>
          <a href="/index.html#services">Services</a>
          <a href="/portfolio.html" onClick={(e)=>{ e.preventDefault(); window.location.href = '/portfolio.html'; }}>Portfolio</a>
        </nav>
        <a className="contact-btn" href="/index.html#contact">Contact</a>
      </div>
    </header>
  )
}
