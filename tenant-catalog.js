(() => {
    const shell = document.querySelector('[data-catalog-book]');

    if (!shell) {
        return;
    }

    const book = shell.querySelector('[data-book-pages]');
    const image = shell.querySelector('[data-book-image]');
    const frame = shell.querySelector('[data-book-frame]');
    const previousButton = shell.querySelector('[data-book-prev]');
    const nextButton = shell.querySelector('[data-book-next]');
    const status = document.querySelector('[data-book-status]');
    const pageCount = Number(shell.dataset.pageCount);
    let currentPage = 1;
    let turnTimer;

    const imageUrl = (page) => `${shell.dataset.pagePrefix}${String(page).padStart(2, '0')}.jpg`;

    const render = () => {
        if (image) {
            image.src = imageUrl(currentPage);
            image.alt = `Katalog BGNCorp, halaman ${currentPage}`;
        } else if (frame) {
            frame.src = `${shell.dataset.pdfUrl}#page=${currentPage}&toolbar=0&navpanes=0&view=Fit`;
        }
        status.textContent = `Halaman ${currentPage} dari ${pageCount}`;
        previousButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage >= pageCount;
    };

    const turn = (direction) => {
        const targetPage = currentPage + direction;

        if (targetPage < 1 || targetPage > pageCount || targetPage === currentPage) {
            return;
        }

        clearTimeout(turnTimer);
        currentPage = targetPage;
        book.classList.add('is-turning');
        render();
        turnTimer = window.setTimeout(() => book.classList.remove('is-turning'), 180);
    };

    previousButton.addEventListener('click', () => turn(-1));
    nextButton.addEventListener('click', () => turn(1));
    shell.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            turn(event.key === 'ArrowRight' ? 1 : -1);
        }
    });
    render();
})();
