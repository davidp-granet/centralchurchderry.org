'use strict';

const allowsHandwriting = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (allowsHandwriting) {
    document.documentElement.classList.add('handwriting-enabled');
}
