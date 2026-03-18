(function () {

  const load = (src) => new Promise(resolve => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve()
    const s = document.createElement('script')
    s.src = src
    s.defer = true
    s.onload = resolve
    document.head.appendChild(s)
  })

  window.addEventListener('DOMContentLoaded', async () => {

    await load('https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js')

    await Promise.all([
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js'),
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/CustomEase.min.js'),
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/CustomBounce.min.js'),
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js'),
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/MotionPathPlugin.min.js'),
      load('https://cdn.jsdelivr.net/npm/gsap@3/dist/Flip.min.js')
    ])

    await Promise.all([
      load('https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'),
      load('https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1/bundled/lenis.min.js'),
      load('https://cdn.jsdelivr.net/npm/jquery.arctext@1/jquery.arctext.min.js')
    ])

    document.dispatchEvent(new Event('vendors:ready'))
  })

})()

document.addEventListener('vendors:ready', () => {

  // GSAP
  if (window.gsap) {
    gsap.registerPlugin(
      ScrollTrigger,
      CustomEase,
      CustomBounce,
      SplitText,
      MotionPathPlugin,
      Flip
    )
  }

  // Lenis (desktop only)
  if (window.Lenis && window.innerWidth > 1024) {
    const lenis = new Lenis({ smooth: true })

    function raf(t) {
      lenis.raf(t)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }

})
