const viewer = document.querySelector('dialog');
if (typeof viewer.showModal === 'function') {
  const large = viewer.querySelector('img');
  document.querySelectorAll('.frame').forEach(frame => {
    frame.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      large.src = frame.href;
      large.alt = frame.querySelector('img').alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', () => viewer.close());
}
