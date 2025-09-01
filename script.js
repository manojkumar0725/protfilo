function toggleMode() {
    document.body.classList.toggle('dark-mode');
  }
  
  // Animate skill bars when in view
  window.addEventListener('load', () => {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = width;
      }, 300);
    });
  });
s  