import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.directive('reveal', {
  mounted(el: HTMLElement) {
    el.classList.add('reveal-hidden')
    
    // Stagger any child elements marked with the reveal-child class
    const children = el.querySelectorAll('.reveal-child')
    children.forEach((child: Element, index: number) => {
      child.classList.add('reveal-child-hidden');
      (child as HTMLElement).style.setProperty('--reveal-delay', `${index * 0.08}s`)
    })

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('reveal-visible')
        children.forEach((child: Element) => {
          child.classList.add('reveal-child-visible')
        })
        observer.unobserve(el)
      }
    }, { 
      threshold: 0.05,
      rootMargin: '0px 0px -50px 0px'
    })
    observer.observe(el)
  }
})

app.mount('#app')
