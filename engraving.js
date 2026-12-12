document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('engraving-toggle');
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
        logoInput.value = '';
        removeLogoBtn.style.display = 'none';
        updatePreview();
    });
});
