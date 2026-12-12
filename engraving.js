document.addEventListener('DOMContentLoaded', () => {
    // 1. ANIMACIONES SUTILES AL HACER SCROLL
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(el => observer.observe(el));
    }

    // 2. FORMULARIO RÁPIDO PARA PEDIDOS B2B (INDEX.HTML)
    const b2bToggle = document.getElementById('b2b-quote-toggle');
    const b2bForm = document.getElementById('b2b-quote-form');
    const b2bFeedback = document.getElementById('b2b-feedback');

    if (b2bToggle && b2bForm) {
        b2bToggle.addEventListener('click', () => {
            b2bForm.classList.toggle('active');
        });

        b2bForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const company = document.getElementById('b2b-company').value.trim();
            const qty = document.getElementById('b2b-qty').value;
            b2bFeedback.textContent = `Thank you, ${company}. Quote request for ${qty} units received (Demo).`;
            b2bForm.reset();
        });
    }

    // 3. GRABADO LÁSER EN VIVO Y MODAL DE COMPRA (PÁGINAS DE PRODUCTO)
    const toggle = document.getElementById('engraving-toggle');
    if (!toggle) return;

    const controls = document.getElementById('engraving-controls');
    const priceEl = document.getElementById('product-price');
    const basePrice = Number(priceEl.dataset.basePrice);

    const tabs = document.querySelectorAll('.engraving-tab');
    const textPanel = document.getElementById('panel-text');
    const logoPanel = document.getElementById('panel-logo');

    const textInput = document.getElementById('engraving-text-input');
    const logoInput = document.getElementById('engraving-logo-input');
    const removeLogoBtn = document.getElementById('remove-logo-btn');

    const previewText = document.getElementById('preview-text');
    const previewLogo = document.getElementById('preview-logo');

    let currentMode = 'text';
    let uploadedLogoSrc = '';
    let uploadedLogoName = '';

    function updatePreview() {
        if (!toggle.checked) {
            previewText.textContent = '';
            previewLogo.style.display = 'none';
            priceEl.textContent = `€${basePrice}`;
            return;
        }

        priceEl.textContent = `€${basePrice + 5}`;

        if (currentMode === 'text') {
            previewLogo.style.display = 'none';
            previewText.textContent = textInput.value.trim();
        } else {
            previewText.textContent = '';
            if (uploadedLogoSrc) {
                previewLogo.src = uploadedLogoSrc;
                previewLogo.style.display = 'block';
            } else {
                previewLogo.style.display = 'none';
            }
        }
    }

    toggle.addEventListener('change', () => {
        controls.classList.toggle('active', toggle.checked);
        updatePreview();
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentMode = tab.dataset.mode;

            textPanel.classList.toggle('active', currentMode === 'text');
            logoPanel.classList.toggle('active', currentMode === 'logo');
            updatePreview();
        });
    });

    textInput.addEventListener('input', updatePreview);

    logoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        uploadedLogoName = file.name;

        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedLogoSrc = event.target.result;
            removeLogoBtn.style.display = 'inline-block';
            updatePreview();
        };
        reader.readAsDataURL(file);
    });

    removeLogoBtn.addEventListener('click', () => {
        uploadedLogoSrc = '';
        uploadedLogoName = '';
        logoInput.value = '';
        removeLogoBtn.style.display = 'none';
        updatePreview();
    });

    // Modal de resumen de pedido al clicar "Buy Now"
    const buyBtn = document.getElementById('buy-now-btn');
    const modal = document.getElementById('order-modal');
    const modalClose = document.getElementById('modal-close');
    const modalDone = document.getElementById('modal-done-btn');

    if (buyBtn && modal) {
        const modalModel = document.getElementById('modal-model');
        const modalEngraving = document.getElementById('modal-engraving');
        const modalTotal = document.getElementById('modal-total');
        const productTitle = document.querySelector('.detail-title').textContent;

        buyBtn.addEventListener('click', () => {
            modalModel.textContent = productTitle;

            if (!toggle.checked) {
                modalEngraving.textContent = 'None';
                modalTotal.textContent = `€${basePrice}`;
            } else if (currentMode === 'text') {
                const txt = textInput.value.trim();
                modalEngraving.textContent = txt ? `Text: "${txt.toUpperCase()}" (+€5)` : 'Text (not entered) (+€5)';
                modalTotal.textContent = `€${basePrice + 5}`;
            } else {
                modalEngraving.textContent = uploadedLogoName ? `Logo: ${uploadedLogoName} (+€5)` : 'Custom Logo (+€5)';
                modalTotal.textContent = `€${basePrice + 5}`;
            }

            modal.classList.add('active');
        });

        const closeModal = () => modal.classList.remove('active');
        modalClose.addEventListener('click', closeModal);
        modalDone.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
});
