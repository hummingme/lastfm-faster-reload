// ==UserScript==
// @name Last.fm Faster Reload
// @namespace https://github.com/hummingme
// @description Performs a SPA reload of the current page when the last.fm logo is clicked.
// @version 1.1.0
// @author hummingme
// @license MIT
// @match https://www.last.fm/*
// @noframes
// @grant none
// @homepageURL https://github.com/hummingme/lastfm-faster-reload
// @supportURL https://github.com/hummingme/lastfm-faster-reload/issues
// @downloadURL https://raw.githubusercontent.com/hummingme/lastfm-faster-reload/refs/heads/main/lastfm-faster-reload.user.js
// @icon https://raw.githubusercontent.com/hummingme/lastfm-faster-reload/refs/heads/main/assets/lastfm-icon.png
// ==/UserScript==

installClickHandler(document);

(new MutationObserver(mutations => {
    for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
            const children = node.children;
            if (children &&
                children.length > 2 &&
                children[1].classList.contains('masthead')) {
                installClickHandler(node);
            }
        }
    }
})).observe(document.body, { childList: true, subtree: true });

function installClickHandler(node) {
    const logo = document.querySelector('.masthead-logo');
    if (logo) {
        logo.firstElementChild.remove();
        logo.style.cursor = 'pointer';
        logo.title = 'click to reload the current page';
        logo.addEventListener('click', reloadPage);
    }
}

function reloadPage() {
    handleScrollPosition();
    const link = document.createElement('a');
    link.href = location.href;
    link.style.display = 'none';
    document.body.append(link);
    link.click();
    link.remove();
}

function handleScrollPosition() {
    const scrollY = window.scrollY;
    if (scrollY === 0) return;

    function scrollendHandler() {
        if (window.scrollY === 0) {
            window.scrollTo(0, scrollY);
        }
        document.removeEventListener('scrollend', scrollendHandler);
    }
    document.addEventListener('scrollend', scrollendHandler);
    setTimeout(() => document.removeEventListener('scrollend', scrollendHandler), 3000);
}
