(() => {
    const content = document.querySelector('.blog-content');
    const progress = document.querySelector('.reading-progress');
    const headings = [...content.querySelectorAll('h1, h2, h3')];
    const mobile = document.querySelector('.mobile-contents');
    const sidebar = document.querySelector('.blog-toc-sidebar');
    const list = sidebar.querySelector('ul');
    sidebar.hidden = !headings.length;
    mobile.hidden = !headings.length;

    const links = headings.map((heading, index) => {
        if (!heading.id) heading.id = 'heading-' + index;
        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent;
        link.className = 'toc-' + heading.tagName.toLowerCase();
        list.appendChild(document.createElement('li')).appendChild(link);
        return link;
    });
    mobile.querySelector('ul').replaceWith(list.cloneNode(true));
    mobile.addEventListener('click', event => {
        if (event.target.closest('a')) mobile.open = false;
    });

    let active = -1;
    function update() {
        const bottom = content.getBoundingClientRect().bottom + window.scrollY;
        const total = Math.max(1, bottom - window.innerHeight);
        progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY / total)) + ')';
        let index = -1;
        headings.forEach((heading, i) => {
            if (heading.getBoundingClientRect().top <= 100) index = i;
        });
        if (index === active) return;
        if (active >= 0) links[active].classList.remove('toc-active');
        active = index;
        if (active < 0) return;
        const link = links[active];
        link.classList.add('toc-active');
        const box = link.getBoundingClientRect();
        const bounds = sidebar.getBoundingClientRect();
        if (box.top < bounds.top || box.bottom > bounds.bottom) {
            sidebar.scrollTop += box.top - bounds.top - bounds.height / 3;
        }
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    update();
})();
