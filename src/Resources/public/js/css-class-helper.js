(function () {
    'use strict';

    const cssClassHelperConfig = window.cssClassHelperConfig || {};
    const classInputSelector = 'input[id="ctrl_cssID_1"]';
    

    function readClasses(input) {
        return new Set(input.value.trim().split(/\s+/).filter(Boolean));
    }

    function writeClasses(input, classes) {
        input.value = Array.from(classes).join(' ');
        input.dispatchEvent(new Event('input', {bubbles: true}));
        input.dispatchEvent(new Event('change', {bubbles: true}));
    }

    function syncButtons(input, buttons) {
        const classes = readClasses(input);

        buttons.forEach((button, className) => {
            const active = classes.has(className);
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function createGroup(input, group) {
        const wrapper = document.createElement('details');
        wrapper.className = 'css-class-helper__group';
    
        const configuredClasses = Object.keys(group.options);
        const activeClasses = readClasses(input);
    
        wrapper.open = configuredClasses.some((className) => {
            return activeClasses.has(className);
        });
    
        const title = document.createElement('summary');
        title.className = 'css-class-helper__group-title';
        title.textContent = group.label;
        wrapper.append(title);
    
        const options = document.createElement('div');
        options.className = 'css-class-helper__options';
        wrapper.append(options);
    
        const buttons = new Map();
    
        Object.entries(group.options).forEach(([className, label]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'css-class-helper__option';
            button.textContent = label;
            button.dataset.cssClass = className;
            button.setAttribute('aria-pressed', 'false');
    
            button.addEventListener('click', () => {
                const classes = readClasses(input);
    
                if (classes.has(className)) {
                    classes.delete(className);
                } else {
                    if (!group.multiple) {
                        configuredClasses.forEach((configuredClass) => classes.delete(configuredClass));
                    }
    
                    classes.add(className);
                }
    
                writeClasses(input, classes);
                syncButtons(input, buttons);
            });
    
            buttons.set(className, button);
            options.append(button);
        });
    
        input.addEventListener('input', () => syncButtons(input, buttons));
        input.addEventListener('change', () => syncButtons(input, buttons));
        syncButtons(input, buttons);
    
        return wrapper;
    }

    function createHelper(input) {
        const widget = input.closest('.widget') || input.parentElement;
    
        if (!widget) {
            return;
        }
    
        // Nicht doppelt einfügen.
        if (widget.nextElementSibling?.classList.contains('css-class-helper')) {
            return;
        }
    
        const helper = document.createElement('section');
        helper.className = 'css-class-helper';
        helper.setAttribute('aria-label', 'CSS Klassen Helfer');
    
        const heading = document.createElement('h3');
        heading.className = 'css-class-helper__title';
        heading.textContent = 'CSS Klassen Helfer';
        helper.append(heading);
    
        Object.values(cssClassHelperConfig).forEach((category) => {
            const categoryDetails = document.createElement('details');

            const activeClasses = readClasses(input);
            
            const hasActiveOption = Object.values(category.groups).some((group) => {
                return Object.keys(group.options).some((className) => {
                    return activeClasses.has(className);
                });
            });
            
            categoryDetails.open = hasActiveOption;
    
            const summary = document.createElement('summary');
            summary.textContent = category.label;
            categoryDetails.append(summary);
    
            Object.values(category.groups).forEach((group) => {
                categoryDetails.append(createGroup(input, group));
            });
    
            helper.append(categoryDetails);
        });
    
        widget.insertAdjacentElement('afterend', helper);
    }

    function initialize() {
        const inputs = document.querySelectorAll(classInputSelector);
    
        console.log('CSS-Helfer: gefundene Felder', inputs.length);
    
        inputs.forEach((input) => {
            console.log('CSS-Helfer: initialisiere', input);
            createHelper(input);
        });
    }

let initializeQueued = false;
    
    function scheduleInitialize() {
        if (initializeQueued) {
            return;
        }
    
        initializeQueued = true;
    
        requestAnimationFrame(() => {
            initializeQueued = false;
            initialize();
        });
    }
    
    function start() {
        initialize();
    
        const observer = new MutationObserver(() => {
            scheduleInitialize();
        });
    
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
        });
    }
    
    if ('loading' === document.readyState) {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
}());
