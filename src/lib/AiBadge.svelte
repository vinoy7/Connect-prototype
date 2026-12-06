<script>
  // Fuse AI indicator: plays the Lottie from design (src/assets/ai-animation.json), static under reduced motion.
  import lottie from 'lottie-web/build/player/lottie_light';
  import data from '../assets/ai-animation.json';
  let { label = 'AI automation on', size = 24 } = $props();
  let el;
  $effect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const a = lottie.loadAnimation({ container: el, renderer: 'svg', loop: true, autoplay: !still, animationData: data });
    if (still) a.goToAndStop(0, true);
    return () => a.destroy();
  });
</script>
<span bind:this={el} role="img" aria-label={label} title={label} style="display:inline-block;width:{size}px;height:{size}px"></span>
