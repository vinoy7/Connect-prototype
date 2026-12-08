<script>
  import Icon from './Icon.svelte';
  let { color = 'pink', size = 40 } = $props();
  const C = { pink: ['#ffebf3', '#e5b8cb', '#c2628c'], orange: ['#ffecd6', '#e1bb8f', '#b0702c'], blue: ['#e1f0f5', '#abccd6', '#3f7f93'], yellow: ['#fcf4ca', '#d6c66b', '#8a7a1f'], brown: ['#f1e4dd', '#d6beab', '#8a6248'], lavender: ['#eaefff', '#abb5d6', '#4f5f9a'] };
</script>
<span class="av" style="width:{size}px;height:{size}px;background:{C[color][0]};border-color:{C[color][1]}"><Icon name="building" size={size * 0.45} color={C[color][2]} /></span>
<style>.av { display: inline-grid; place-items: center; border-radius: 50%; border: 1px solid; flex-shrink: 0; }</style>
