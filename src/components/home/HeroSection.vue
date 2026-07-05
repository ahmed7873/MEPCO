<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { ArrowRight, Phone } from 'lucide-vue-next'
import gsap from 'gsap'
import FluidCursor from '@/components/ui/fluid-cursor/FluidCursor.vue'

const heroRef = ref(null)
const enabled = ref(false)
const initialPointer = ref(null)
const sliderReady = ref(false)

/* ---------------- Fluid cursor hover/entry logic ---------------- */
function isInsideHero(clientX, clientY) {
  if (!heroRef.value) return false
  const rect = heroRef.value.getBoundingClientRect()
  return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
}

function checkInitialMousePosition(e) {
  if (isInsideHero(e.clientX, e.clientY)) {
    initialPointer.value = { x: e.clientX, y: e.clientY }
    enabled.value = true
  }
}

function onHeroPointerEnter(e) {
  initialPointer.value = { x: e.clientX, y: e.clientY }
  enabled.value = true
}

const scrollToNext = () => {
  window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
}

/* ---------------- Revolution Slider script/style loader ---------------- */
function loadStyle(href) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`link[href="${href}"]`)) return resolve()
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.type = 'text/css'
    link.href = href
    link.onload = resolve
    link.onerror = () => reject(new Error(`Failed to load CSS: ${href}`))
    document.head.appendChild(link)
  })
}

// Libraries: load once, never reload on remount
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve()
    const script = document.createElement('script')
    script.src = src
    script.async = false
    script.onload = resolve
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
    document.body.appendChild(script)
  })
}

// Init script: must re-execute every time the component mounts
function forceLoadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-rev-init="${src}"]`)
    if (existing) existing.remove() // drop the old tag so we can inject a fresh one

    const script = document.createElement('script')
    script.src = `${src}?t=${Date.now()}` // cache-bust to guarantee execution
    script.dataset.revInit = src
    script.async = false
    script.onload = resolve
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
    document.body.appendChild(script)
  })
}

async function loadSequential(list) {
  for (const src of list) {
    await loadScript(src)
  }
}

async function initRevolutionSlider() {
  await Promise.all([
    loadStyle('/assets/revolution-slider/css/settings.css'),
    loadStyle('/assets/revolution-slider/css/layers.css'),
    loadStyle('/assets/revolution-slider/css/navigation.css'),
    loadStyle('/assets/css/revoluasion-slider/revolion-slider.css'),
    loadStyle('/assets/css/reveloulation-main-image.css'),
  ])

  if (!window.jQuery) {
    await loadScript('/assets/js/jquery-3.6.0.min.js')
  }

  await loadSequential([
    '/assets/revolution-slider/js/jquery.themepunch.tools.min.js',
    '/assets/revolution-slider/js/jquery.themepunch.revolution.min.js',
  ])

  await loadSequential([
    '/assets/revolution-slider/js/extensions/revolution.extension.actions.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.carousel.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.kenburn.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.migration.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.video.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.slideanims.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.layeranimation.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.navigation.min.js',
    '/assets/revolution-slider/js/extensions/revolution.extension.parallax.min.js',
  ])

  // Destroy any leftover instance from a previous mount before re-initializing
  if (window.__revapi34 && typeof window.__revapi34.revkill === 'function') {
    try {
      window.__revapi34.revkill()
    } catch (e) {
      console.warn('Could not cleanly destroy previous slider instance:', e)
    }
    window.__revapi34 = null
  }

  await forceLoadScript('/assets/extra-rev-slider-new.js')

  await nextTick()
  window.dispatchEvent(new Event('resize'))
  sliderReady.value = true
}

onMounted(() => {
  // ... gsap timeline unchanged ...

  window.addEventListener('mousemove', checkInitialMousePosition, { once: true })

  initRevolutionSlider().catch((err) => {
    console.error('Revolution Slider failed to load:', err)
  })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', checkInitialMousePosition)

  // Destroy the slider instance when leaving the page
  if (window.__revapi34 && typeof window.__revapi34.revkill === 'function') {
    try {
      window.__revapi34.revkill()
    } catch (e) {
      console.warn('Error destroying slider on unmount:', e)
    }
    window.__revapi34 = null
  }
})
</script>

<template>
  <section id="home" ref="heroRef"
    class="relative min-h-[100vh] flex items-center justify-center pt-20 overflow-hidden bg-bg"
    @pointerenter="onHeroPointerEnter" @pointerleave="enabled = false">
    <!-- Revolution Slider background layer -->
    <div class="absolute inset-0 z-0">
      <div id="rev_slider_home_wrapper" class="rev_slider_wrapper fullwidthbanner-container w-full h-full"
        data-alias="news-gallery34"
        style="margin:0px auto;background-color:#ffffff;padding:0px;margin-top:0px;margin-bottom:0px;">
        <div id="rev_slider_home" class="rev_slider fullwidthabanner" style="display:none;" data-version="5.0.7">
          <ul>
            <!-- SLIDE 3 -->
            <li data-index="rs-3" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/3.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <!-- MAIN IMAGE -->
              <img src="/assets/images/main_silder/3.jpeg" alt="" data-bgposition="top 30%" data-bgfit="cover"
                data-bgrepeat="no-repeat" data-bgparallax="10" class="rev-slidebg" data-no-retina>
              <!-- LAYERS -->
              <!-- LAYER NR. 1 -->
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-3-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.25);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <!-- LAYER NR. 2 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-3-layer-2"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 100px; max-width: 100px; white-space: normal;">


              </div>
              <!-- LAYER NR. 3 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-3-layer-3"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['280','220','180','180']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <!-- LAYER NR. 3 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-3-layer-4"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <!-- LAYER NR. 4 -->
              <div class="tp-caption rs-parallaxlevel-0" id="slide-3-layer-5"
                data-x="['center','center','center','center']" data-hoffset="['310','33','0','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="nowrap"
                data-transform_idle="o:1;" data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;" data-mask_in="x:0px;y:0px;"
                data-mask_out="x:0;y:0;" data-start="1000" data-splitin="none" data-splitout="none"
                data-responsive_offset="on" data-responsive="off"
                style="z-index: 8; white-space: nowrap;outline:none;box-shadow:none;box-sizing:border-box;-moz-box-sizing:border-box;-webkit-box-sizing:border-box;">
              </div>
            </li>
            <!-- SLIDE 2 -->
            <li data-index="rs-2" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/2.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <!-- MAIN IMAGE -->
              <img src="/assets/images/main_silder/2.jpeg" alt="" data-bgposition="center center" data-bgfit="cover"
                data-bgrepeat="no-repeat" class="rev-slidebg" data-no-retina>
              <!-- LAYERS -->
              <!-- LAYER NR. 1 -->
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-2-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.35);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <!-- LAYER NR. 2 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-2-layer-2"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['28','24','24','24']" data-lineheight="['33','30','30','30']"
                data-fontweight="['600','600','600','600']" data-textalign="['center','center','center','center']"
                data-width="none" data-height="none" data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <!-- LAYER NR. 3 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-2-layer-3"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['top','top','top','top']" data-voffset="['165','135','105','130']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-textalign="['center','center','center','center']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="normal"
                data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 600px; max-width: 600px; white-space: normal;">

              </div>
              <!-- LAYER NR. 4 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-2-layer-4"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['top','top','top','top']" data-voffset="['320','260','220','220']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-textalign="['center','center','center','center']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="nowrap"
                data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <!-- LAYER NR. 5 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-2-layer-5"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['top','top','top','top']" data-voffset="['400','340','300','300']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="none" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
                <div dir="rtl" class="flex w-full items-center justify-center p-4">
                </div>
              </div>
            </li>
            <!-- SLIDE 1 -->
            <li data-index="rs-1" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/1.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <!-- MAIN IMAGE -->
              <img src="/assets/images/main_silder/1.jpeg" alt="" data-bgposition="top 40%" data-bgfit="cover"
                data-bgrepeat="no-repeat" data-bgparallax="10" class="rev-slidebg" data-no-retina>
              <!-- LAYERS -->
              <!-- LAYER NR. 1 -->
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-1-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.35);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <!-- LAYER NR. 2 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-1-layer-2"
                data-x="['left','left','left','left']" data-hoffset="['50','50','50','30']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-width="['700','650','600','420']" data-height="none"
                data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 200px; max-width: 200px; white-space: normal;">
              </div>
              <!-- LAYER NR. 3 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-1-layer-3"
                data-x="['left','left','left','left']" data-hoffset="['50','50','50','30']"
                data-y="['top','top','top','top']" data-voffset="['280','220','180','180']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','600','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <!-- LAYER NR. 4 -->
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-1-layer-4"
                data-x="['left','left','left','left']" data-hoffset="['53','53','53','30']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','600','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
            </li>
            <!-- SLIDE 4 -->
            <li data-index="rs-4" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/4.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <!-- MAIN IMAGE -->
              <img src="/assets/images/main_silder/4.jpeg" alt="" data-bgposition="top 30%" data-bgfit="cover"
                data-bgrepeat="no-repeat" data-bgparallax="10" class="rev-slidebg" data-no-retina>
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-4-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.25);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-4-layer-2"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 600px; max-width: 600px; white-space: normal;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-4-layer-3"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['280','220','180','180']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-4-layer-4"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption rs-parallaxlevel-0" id="slide-4-layer-5"
                data-x="['center','center','center','center']" data-hoffset="['310','33','0','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="nowrap"
                data-transform_idle="o:1;" data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;" data-mask_in="x:0px;y:0px;"
                data-mask_out="x:0;y:0;" data-start="1000" data-splitin="none" data-splitout="none"
                data-responsive_offset="on" data-responsive="off"
                style="z-index: 8; white-space: nowrap;outline:none;box-shadow:none;box-sizing:border-box;">
              </div>
            </li>
            <!-- SLIDE 5 -->
            <li data-index="rs-5" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/5.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <img src="/assets/images/main_silder/5.jpeg" alt="" data-bgposition="top 30%" data-bgfit="cover"
                data-bgrepeat="no-repeat" data-bgparallax="10" class="rev-slidebg" data-no-retina>
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-5-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.25);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-5-layer-2"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 600px; max-width: 600px; white-space: normal;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-5-layer-3"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['280','220','180','180']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-5-layer-4"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption rs-parallaxlevel-0" id="slide-5-layer-5"
                data-x="['center','center','center','center']" data-hoffset="['310','33','0','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="nowrap"
                data-transform_idle="o:1;" data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;" data-mask_in="x:0px;y:0px;"
                data-mask_out="x:0;y:0;" data-start="1000" data-splitin="none" data-splitout="none"
                data-responsive_offset="on" data-responsive="off"
                style="z-index: 8; white-space: nowrap;outline:none;box-shadow:none;box-sizing:border-box;">
              </div>
            </li>
            <!-- SLIDE 6 -->
            <li data-index="rs-6" data-transition="slidingoverlayhorizontal" data-slotamount="default"
              data-easein="default" data-easeout="default" data-masterspeed="default"
              data-thumb="/assets/images/main_silder/7.jpeg" data-rotate="0" data-fstransition="fade"
              data-fsmasterspeed="1500" data-fsslotamount="7" data-saveperformance="off" data-title="Make an Impact">
              <img src="/assets/images/main_silder/7.jpeg" alt="" data-bgposition="top 30%" data-bgfit="cover"
                data-bgrepeat="no-repeat" data-bgparallax="10" class="rev-slidebg" data-no-retina>
              <div class="tp-caption tp-shape tp-shapewrapper tp-resizeme rs-parallaxlevel-0" id="slide-6-layer-1"
                data-x="['center','center','center','center']" data-hoffset="['0','0','0','0']"
                data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-width="full"
                data-height="full" data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="opacity:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="opacity:0;s:1000;e:Power3.easeInOut;s:1000;e:Power3.easeInOut;" data-start="1000"
                data-basealign="slide" data-responsive_offset="on"
                style="z-index: 5;background-color:rgba(0, 0, 0, 0.25);border-color:rgba(0, 0, 0, 1.00);">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-6-layer-2"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['120','100','70','90']"
                data-fontsize="['56','46','40','36']" data-lineheight="['70','60','50','45']"
                data-fontweight="['800','700','700','700']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="normal" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 6; min-width: 600px; max-width: 600px; white-space: normal;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-6-layer-3"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['280','220','180','180']"
                data-fontsize="['18','18','16','13']" data-lineheight="['30','30','28','25']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption tp-resizeme text-white rs-parallaxlevel-0" id="slide-6-layer-4"
                data-x="['center','center','center','center']" data-hoffset="['310','200','100','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-fontsize="['18','18','16','16']" data-lineheight="['30','30','30','30']"
                data-fontweight="['600','600','600','600']" data-width="['700','650','500','420']" data-height="none"
                data-whitespace="nowrap" data-transform_idle="o:1;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;"
                data-mask_in="x:0px;y:0px;s:inherit;e:inherit;" data-mask_out="x:0;y:0;s:inherit;e:inherit;"
                data-start="1000" data-splitin="none" data-splitout="none" data-responsive_offset="on"
                style="z-index: 7; white-space: nowrap;">
              </div>
              <div class="tp-caption rs-parallaxlevel-0" id="slide-6-layer-5"
                data-x="['center','center','center','center']" data-hoffset="['310','33','0','0']"
                data-y="['top','top','top','top']" data-voffset="['360','290','260','260']"
                data-width="['700','650','600','420']" data-height="none" data-whitespace="nowrap"
                data-transform_idle="o:1;" data-transform_hover="o:1;rX:0;rY:0;rZ:0;z:0;s:300;e:Power1.easeInOut;"
                data-transform_in="y:[-100%];z:0;rX:0deg;rY:0;rZ:0;sX:1;sY:1;skX:0;skY:0;s:1500;e:Power3.easeInOut;"
                data-transform_out="auto:auto;s:1000;e:Power3.easeInOut;" data-mask_in="x:0px;y:0px;"
                data-mask_out="x:0;y:0;" data-start="1000" data-splitin="none" data-splitout="none"
                data-responsive_offset="on" data-responsive="off"
                style="z-index: 8; white-space: nowrap;outline:none;box-shadow:none;box-sizing:border-box;">
              </div>
            </li>
          </ul>
          <div class="tp-bannertimer tp-top" style="height: 5px; background-color: #2563EB;"></div>
        </div>
      </div>
    </div>



    <!-- Dark gradient overlay so text stays readable over the slider -->
    <div class="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/60 via-black/20 to-black/10">
    </div>

    <!-- Content -->
    <div class="absolute bottom-50 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity z-20 hero-text-reveal cursor-pointer">
      <div class="max-w-4xl mx-auto flex flex-col items-center">
        <!-- <h1
          class="font-heading font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-6 overflow-hidden">
          <div class="hero-text-reveal text-white">{{ $t('hero.title') }}</div>
          <div class="hero-text-reveal gradient-text inline-block mt-2">{{ $t('hero.titleHighlight') }}</div>
        </h1>

        <p class="hero-text-reveal text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed">
          {{ $t('hero.subtitle') }}
        </p> -->

        <div class="flex flex-col sm:flex-row items-center gap-4">
          <router-link to="/products" class="hero-button-reveal btn btn-primary btn-lg w-full sm:w-auto group">
            {{ $t('hero.explore') }}
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </router-link>

          <router-link to="/contact" class="hero-button-reveal btn btn-secondary btn-lg w-full sm:w-auto group glass">
            <Phone class="w-5 h-5 text-primary" />
            {{ $t('hero.contactUs') }}
          </router-link>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <button @click="scrollToNext"
      class="absolute bottom-25 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity z-20 hero-text-reveal cursor-pointer">
      <span class="text-xs uppercase tracking-widest text-white font-medium">{{ $t('hero.scrollDown') }}</span>
      <div class="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
        <div class="w-1.5 h-1.5 bg-white rounded-full animate-[slide-down_1.5s_infinite]"></div>
      </div>
    </button>
    <!-- Fluid cursor effect -->
    <Transition name="fluid-fade">
      <FluidCursor v-if="enabled" :container="heroRef" :initial-pointer="initialPointer"
        class="absolute inset-0 z-10" />
    </Transition>
  </section>
</template>

<style scoped>
.fluid-fade-enter-active,
.fluid-fade-leave-active {
  transition: opacity 0.6s ease;
}

.fluid-fade-enter-from,
.fluid-fade-leave-to {
  opacity: 0;
}
</style>