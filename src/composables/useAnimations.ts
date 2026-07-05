import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useAnimations() {
  let ctx: gsap.Context

  onMounted(() => {
    setTimeout(() => {
      ctx = gsap.context(() => {
        // Reveal animations
        const revealElements = document.querySelectorAll('.reveal')
        
        revealElements.forEach((el) => {
          gsap.to(el, {
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleClass: 'revealed',
              once: true,
            }
          })
        })

        // Staggered reveals
        const staggerContainers = document.querySelectorAll('.stagger-container')
        
        staggerContainers.forEach((container) => {
          const items = container.querySelectorAll('.stagger-item')
          gsap.fromTo(items, 
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: container,
                start: 'top 80%',
                once: true,
              }
            }
          )
        })

        // Parallax backgrounds
        const parallaxBg = document.querySelectorAll('.parallax-bg')
        
        parallaxBg.forEach((bg) => {
          gsap.to(bg, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
              trigger: bg.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          })
        })
      })
    }, 100) // Delay to ensure DOM is ready
  })

  onUnmounted(() => {
    if (ctx) ctx.revert()
  })

  return {
    gsap,
    ScrollTrigger
  }
}
