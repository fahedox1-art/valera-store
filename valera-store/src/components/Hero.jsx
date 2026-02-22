import React, { useEffect, useRef } from 'react'

export default function Hero(){
  const canvasRef = useRef(null)

  useEffect(()=>{
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight * 0.9
    const particles = []
    const count = Math.floor((w*h)/80000)

    function rand(min,max){return Math.random()*(max-min)+min}

    for(let i=0;i<count;i++){
      particles.push({x:rand(0,w), y:rand(0,h), vx:rand(-0.3,0.3), vy:rand(-0.3,0.3), r:rand(0.8,2)})
    }

    function step(){
      ctx.clearRect(0,0,w,h)
      ctx.fillStyle = 'rgba(212,175,55,0.02)'
      ctx.fillRect(0,0,w,h)
      ctx.fillStyle = '#D4AF37'
      particles.forEach(p=>{
        p.x += p.vx
        p.y += p.vy
        if(p.x<0)p.x=w
        if(p.x>w)p.x=0
        if(p.y<0)p.y=h
        if(p.y>h)p.y=0
        ctx.globalAlpha = 0.9
        ctx.beginPath()
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fill()
      })
      requestAnimationFrame(step)
    }
    step()

    function onResize(){
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight * 0.9
    }
    window.addEventListener('resize', onResize)
    return ()=> window.removeEventListener('resize', onResize)
  },[])

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true"></canvas>
      <div className="hero-inner">
        <h1 className="hero-title"><span className="glow">Creative</span> Designer & Developer <span className="q">?</span></h1>
        <p className="hero-sub">I build designs that solve problems, inspire action, and drive success.</p>
      </div>

      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee">VALERA ✦ VALERA ✦ VALERA ✦</div>
      </div>
    </section>
  )
}
