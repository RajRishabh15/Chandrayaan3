(function () {
    const oldSiteBtn = document.querySelector('footer a.old-site-btn');
    if (!oldSiteBtn) return;

    const targetUrl = oldSiteBtn.getAttribute('href');

    function createNotifyBox() {
        let overlay = document.getElementById('old-site-notify');
        if (overlay) return overlay;

        overlay = document.createElement('div');
        overlay.id = 'old-site-notify';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'notify-title');
        overlay.innerHTML = `
            <div class="notify-box">
                <div class="notify-accent-bar"></div>
                <div class="notify-badge">ALERT</div>
                <h2 id="notify-title" class="notify-title">Redirect Notice</h2>
                <p class="notify-message">Alert: You will now be redirected to the old website of Chandrayaan-3 Mission.</p>
                <div class="notify-actions">
                    <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="notify-btn notify-btn-primary" id="notify-continue">Continue</a>
                    <button type="button" class="notify-btn notify-btn-secondary" id="notify-cancel">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) {
                closeNotifyBox();
            }
        });

        overlay.querySelector('#notify-cancel').addEventListener('click', closeNotifyBox);
        overlay.querySelector('#notify-continue').addEventListener('click', closeNotifyBox);

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && overlay.classList.contains('open')) {
                closeNotifyBox();
            }
        });

        return overlay;
    }

    function closeNotifyBox() {
        const overlay = document.getElementById('old-site-notify');
        if (overlay) {
            overlay.classList.remove('open');
        }
    }

    function openNotifyBox() {
        const overlay = createNotifyBox();
        overlay.classList.add('open');
    }

    oldSiteBtn.addEventListener('click', function (event) {
        event.preventDefault();
        openNotifyBox();
    });
})();
