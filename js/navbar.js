const navbar = document.getElementById('navbar');
const navAnimation = document.getElementById('navAnimation');
const homeSection = document.getElementById('home');
let lastScrollPos = 0;
let isScrollingUp = false;
let scrollTimeout;
let animationTimeout;
let closeAnimationTimeout;

function playNavAnimation() {
    clearTimeout(animationTimeout);
    clearTimeout(closeAnimationTimeout);

    navbar.classList.add('animation-active');
    navAnimation.classList.remove('closing', 'open');
    navAnimation.classList.remove('play');
    void navAnimation.offsetWidth;
    navAnimation.classList.add('play');

    navAnimation.addEventListener('animationend', finishOpening);
}

function finishOpening(event) {
    if (event.animationName !== 'navLeftOpen') {
        return;
    }

    navAnimation.removeEventListener('animationend', finishOpening);
    navAnimation.classList.remove('play');
    navAnimation.classList.add('open');
}

function closeNavAnimation() {
    clearTimeout(animationTimeout);
    clearTimeout(closeAnimationTimeout);

    if (!navAnimation.classList.contains('open')) {
        navAnimation.classList.remove('play');
        navbar.classList.remove('animation-active');
        return;
    }

    navAnimation.classList.remove('open');
    navAnimation.classList.add('closing');

    closeAnimationTimeout = setTimeout(() => {
        navAnimation.classList.remove('closing');
        navbar.classList.remove('animation-active');
    }, 500);
}

function updateHomeState(currentScrollPos) {
    const homeEnd = homeSection.offsetTop + homeSection.offsetHeight;
    const isInHome = currentScrollPos < homeEnd;

    navbar.classList.toggle('home-state', isInHome);

    if (isInHome) {
        navbar.classList.remove('hidden');
        navbar.classList.add('visible');
        closeNavAnimation();
    }

    return isInHome;
}

navbar.addEventListener('mouseenter', () => {
    if (
        !navbar.classList.contains('home-state') &&
        !navbar.classList.contains('animation-active')
    ) {
        playNavAnimation();
    }
});
navbar.addEventListener('mouseleave', closeNavAnimation);

window.addEventListener('scroll', () => {
    const currentScrollPos = window.scrollY;
    const isInHome = updateHomeState(currentScrollPos);

    if (isInHome) {
        lastScrollPos = currentScrollPos;
        return;
    }

    const scrollingUp = currentScrollPos < lastScrollPos;

    // Determine scroll direction
    isScrollingUp = scrollingUp;

    // If scrolled down more than 100px and scrolling down, hide the nav
    if (currentScrollPos > 100 && currentScrollPos > lastScrollPos) {
        navbar.classList.remove('scroll-up-state');
        navbar.classList.add('hidden');
        navbar.classList.remove('visible');
        closeNavAnimation();
    } 
    // If scrolling up or at top, show the nav
    else if (currentScrollPos < lastScrollPos || currentScrollPos < 100) {
        navbar.classList.remove('hidden');
        navbar.classList.add('visible');
        if (scrollingUp) {
            if (
                !navbar.classList.contains('animation-active') ||
                navAnimation.classList.contains('closing')
            ) {
                playNavAnimation();
            }

            clearTimeout(animationTimeout);
            animationTimeout = setTimeout(closeNavAnimation, 1800);
        }
    }

    lastScrollPos = currentScrollPos;

    // Clear timeout - consider scrolling stopped after 1 second
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        isScrollingUp = false;
    }, 1000);
});

// Show nav when hovering at the top of the page
document.addEventListener('mousemove', (e) => {
    const currentScrollPos = window.scrollY;
    const isInHome = updateHomeState(currentScrollPos);
    
    if (e.clientY < 100) {
        navbar.classList.remove('hidden');
        navbar.classList.add('visible');
    } 
    // Only hide if scrolled down AND mouse is away AND not currently scrolling up
    else if (
        !isInHome &&
        !navbar.classList.contains('animation-active') &&
        e.clientY > 150 &&
        currentScrollPos > 100 &&
        !isScrollingUp
    ) {
        navbar.classList.add('hidden');
        navbar.classList.remove('visible');
    }
});

// Show nav if user scrolls to very top
updateHomeState(window.scrollY);
