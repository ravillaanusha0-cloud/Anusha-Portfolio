(() => {

    const toggle = document.querySelector('.menu-toggle');
    const links = document.querySelector('.nav-links');

    // Mobile navigation

    if (toggle && links) {

        toggle.addEventListener('click', () => {

            const isOpen = links.classList.toggle('open');

            toggle.setAttribute(
                'aria-expanded',
                String(isOpen)
            );

            toggle.setAttribute(
                'aria-label',
                isOpen ? 'Close navigation' : 'Open navigation'
            );

        });

        // Close navigation after selecting a link

        links.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {

                links.classList.remove('open');

                toggle.setAttribute(
                    'aria-expanded',
                    'false'
                );

                toggle.setAttribute(
                    'aria-label',
                    'Open navigation'
                );

            });

        });

    }

    // Automatically update copyright year

    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
