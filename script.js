document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = "+237641413269";

    // 1. MENU MOBILE HAMBURGER
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }

    // 2. ONGLETS DU FORMULAIRE DE DEVIS
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const serviceTypeInput = document.getElementById('serviceType');
    const quoteForm = document.getElementById('quoteForm');

    function activateTab(tabName) {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        const activeBtn = document.querySelector('.tab-btn[data-tab="' + tabName + '"]');
        const activeContent = document.getElementById('tab-' + tabName);

        if (activeBtn && activeContent) {
            activeBtn.classList.add('active');
            activeContent.classList.add('active');
            if (serviceTypeInput) {
                serviceTypeInput.value = activeBtn.textContent.trim();
            }
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            activateTab(target);
        });
    });

    window.selectTab = function(tabName) {
        activateTab(tabName);
    };

    // 3. ENVOI DU FORMULAIRE VERS WHATSAPP
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('clientName').value.trim();
            const city = document.getElementById('clientCity').value.trim();
            const service = serviceTypeInput ? serviceTypeInput.value : '';
            const detailsEl = document.getElementById('projectDetails');
            const details = detailsEl ? detailsEl.value.trim() : '';

            let specificInfo = "";

            if (service.includes("Réseau")) {
                const netType = document.getElementById('networkType').value;
                const postes = document.getElementById('postesCount').value || "Non précisé";
                specificInfo = "- Intervention : " + netType + "\n- Nombre de postes : " + postes;
            } else if (service.includes("Sécurité")) {
                const secType = document.getElementById('securityType').value;
                const cams = document.getElementById('cameraCount').value || "Non précisé";
                specificInfo = "- Système : " + secType + "\n- Nombre d'équipements : " + cams;
            } else if (service.includes("Web")) {
                const webType = document.getElementById('webType').value;
                const deadline = document.getElementById('webDeadline').value;
                specificInfo = "- Projet : " + webType + "\n- Délai : " + deadline;
            }

            const message = "*NOUVELLE DEMANDE DE DEVIS - CYBERTECH237*\n\n" +
                            "*Client :* " + name + "\n" +
                            "*Lieu :* " + city + "\n" +
                            "*Pole :* " + service + "\n" +
                            specificInfo + "\n" +
                            "*Details :* " + (details || "Aucun detail supplementaire");

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = "https://whatsapp.com" + WHATSAPP_NUMBER + "&text=" + encodedMessage;

            window.open(whatsappUrl, '_blank');
        });
    }

    // 4. FILTRAGE DU PORTFOLIO
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
});
