// Attend que le DOM (Document Object Model) soit entièrement chargé et analysé.
document.addEventListener('DOMContentLoaded', () => {

    // MENU MOBILE BURGER
    const navToggle = document.querySelector('.js-nav-toggle, .site-header__nav-toggle');
    const mainNavigation = document.getElementById('main-navigation-reen');
    const siteHeader = document.querySelector('.site-header');

    if (navToggle && mainNavigation) {
        const toggleMenu = (forceClose = false) => {
            const isActive = forceClose ? false : !mainNavigation.classList.contains('is-active');
            mainNavigation.classList.toggle('is-active', isActive);
            navToggle.classList.toggle('is-active', isActive);
            siteHeader && siteHeader.classList.toggle('nav-open', isActive);
            navToggle.setAttribute('aria-expanded', isActive.toString());
            document.body.style.overflow = isActive ? 'hidden' : '';
        };

        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        // Ferme le menu au clic sur un lien
        mainNavigation.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNavigation.classList.contains('is-active')) {
                    toggleMenu(true);
                }
            });
        });

        // Ferme le menu au clic dehors
        document.addEventListener('click', (e) => {
            if (
                mainNavigation.classList.contains('is-active') &&
                !mainNavigation.contains(e.target) &&
                !navToggle.contains(e.target)
            ) {
                toggleMenu(true);
            }
        });

        // Ferme le menu avec Echap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mainNavigation.classList.contains('is-active')) {
                toggleMenu(true);
                navToggle.focus();
            }
        });
    }


    /* ============================================= */
    /*          2. ANIMATION AU DÉFILEMENT           */
    /* ============================================= */
    // Sélectionne tous les éléments qui ont la classe '.animate-on-scroll'
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if (animatedElements.length > 0) {
        // Crée un nouvel Intersection Observer
        // L'Intersection Observer API permet de réagir lorsque des éléments entrent
        // ou sortent de la fenêtre d'affichage (viewport) ou d'un autre élément.
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                // 'entry.isIntersecting' est vrai si l'élément est (au moins partiellement) visible
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible'); // Ajoute la classe pour déclencher l'animation CSS
                    obs.unobserve(entry.target); // Optionnel: Arrête d'observer l'élément une fois qu'il est visible (pour animer une seule fois)
                }
            });
        }, {
            threshold: 0.1, // L'élément est considéré comme visible si au moins 10% de celui-ci est dans le viewport. Ajustez selon vos besoins (0 à 1).
            // rootMargin: '0px 0px -50px 0px' // Optionnel: Ajuste la "boîte" de détection. Utile si vous voulez déclencher l'animation un peu avant que l'élément soit complètement visible.
        });

        // Commence à observer chaque élément animé
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    /* ============================================= */
    /*    3. LIEN "RETOUR EN HAUT" (Optionnel)       */
    /* ============================================= */
    const backToTopButton = document.querySelector('.back-to-top-link');

    if (backToTopButton) {
        // Affiche le bouton quand on défile vers le bas
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Affiche le bouton après 300px de défilement
                backToTopButton.style.display = 'inline'; // Ou 'block', selon le style du lien
                backToTopButton.style.opacity = '1';
                backToTopButton.style.visibility = 'visible';
            } else {
                backToTopButton.style.opacity = '0';
                backToTopButton.style.visibility = 'hidden';
                // Optionnel: remettre display none après la transition d'opacité
                // setTimeout(() => {
                //    if (window.scrollY <= 300) backToTopButton.style.display = 'none';
                // }, 300); // Doit correspondre à la durée de transition CSS
            }
        });

        // Action de retour en haut au clic
        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault(); // Empêche le comportement par défaut du lien (#)
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Défilement doux
            });
        });

        // Style initial pour le bouton (caché) - Assurez-vous d'avoir des transitions CSS sur opacity/visibility
        backToTopButton.style.display = 'inline'; // Ou 'block'
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
        backToTopButton.style.transition = 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out';
    }


    /* ============================================= */
    /*    4. ACCORDÉON FAQ (si non natif <details>)  */
    /* ============================================= */
    // Nos <details> et <summary> fonctionnent nativement.
    // Mais si on voulait un contrôle custom ou des animations plus poussées :
    const faqItems = document.querySelectorAll('.faq-item'); // En supposant qu'on cible la <details>

    faqItems.forEach(item => {
        const summary = item.querySelector('summary');
        const answer = item.querySelector('.faq-item__answer'); // Le div contenant la réponse

        if (summary && answer) {
            summary.addEventListener('click', (event) => {
                // Empêcher le comportement par défaut de <details> si on gère l'ouverture/fermeture nous-mêmes
                // event.preventDefault(); // Décommentez si vous gérez l'attribut 'open' manuellement

                // Si vous ne faites que styler le comportement natif, vous n'avez pas besoin de grand chose ici,
                // à part peut-être ajouter/retirer des classes pour des animations.
                // Le navigateur gère l'attribut 'open' sur <details>.

                // Exemple d'animation custom (nécessite CSS pour .answer-visible et transition sur height/opacity)
                /*
                if (!item.hasAttribute('open')) { // Avant qu'il ne s'ouvre (l'attribut 'open' est ajouté après le clic)
                    // Déjà géré par le navigateur
                } else { // Avant qu'il ne se ferme
                    // Déjà géré par le navigateur
                }
                */
            });
        }
    });


    // D'autres fonctionnalités peuvent être ajoutées ici (slider pour témoignages, etc.)

}); // Fin de DOMContentLoaded

// MENU BURGER RESPONSIVE
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.site-header__nav-toggle');
  const nav = document.querySelector('.main-navigation');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      // Accessibilité : aria-expanded
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
    });

    // Fermer le menu quand on clique sur un lien (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          nav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Fermer le menu si on appuie sur Echap
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }
});


document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', function() {
        const item = btn.closest('.faq-item');
        const open = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!open) item.classList.add('open');
    });
});
