// Opens case study images in a dialog on the page. Without this script the links still open the file.
{
  const box = document.createElement('dialog');
  box.className = 'viewer theme-lew-ink';
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML = '<div class="viewer-bar"><p></p><button type="button" class="btn solid" autofocus>Close</button></div><div class="viewer-scroll" tabindex="0"><img alt=""></div>';
  document.body.append(box);
  const img = box.querySelector('img'), scroll = box.querySelector('.viewer-scroll');

  document.querySelectorAll('.shots a').forEach(link => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const small = link.querySelector('img');
    img.src = link.href;
    img.alt = small.alt;
    img.width = small.width; img.height = small.height;
    const caption = link.parentElement.querySelector('figcaption');
    box.querySelector('p').textContent = caption ? caption.textContent : link.closest('article').querySelector('h2').textContent;
    box.showModal();
    scroll.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
  }));
  box.querySelector('button').addEventListener('click', () => box.close());
  scroll.addEventListener('click', () => box.close());
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
}
