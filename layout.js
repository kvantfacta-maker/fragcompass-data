(function () {
    'use strict';

    // ═══ 1. HTML-ШАБЛОНЫ ═══
    var HEADER_HTML = '<header class="site-header" id="siteHeader"><div class="navbar"><a href="/" class="logo" aria-label="FragCompass — на главную"><span class="logo-icon-wrap"><span class="logo-pulse"></span><span class="logo-icon"><img src="https://static.tildacdn.com/tila6330-6231-4961-a133-666337633831/logo.webp" alt="FragCompass" width="42" height="42" decoding="async"></span></span><span class="logo-text">Frag<span>Compass</span></span></a><nav class="main-nav" aria-label="Основная навигация"><ul><li><a href="/reviews" class="nav-link">Обзоры</a></li><li><a href="/ratings" class="nav-link">Рейтинги</a></li><li><a href="/news" class="nav-link">Новости</a></li><li><a href="/quiz" class="nav-link">Квиз</a></li><li><a href="/compare" class="nav-link">Сравнение игр</a></li></ul></nav><div class="nav-actions"><button class="icon-btn" type="button" aria-label="Поиск" id="searchBtn"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button><button class="burger" type="button" id="burgerBtn" aria-label="Меню" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button></div></div><div class="mobile-menu" id="mobileMenu"><ul><li><a href="/reviews">Обзоры</a></li><li><a href="/ratings">Рейтинги</a></li><li><a href="/news">Новости</a></li><li><a href="/quiz">Квиз</a></li><li><a href="/compare">Сравнение игр</a></li></ul></div></header>';
    
    var SEARCH_HTML = '<div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchTitle" hidden><div class="search-backdrop" data-search-close></div><div class="search-panel"><button class="search-close" type="button" aria-label="Закрыть поиск" data-search-close><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button><h2 class="search-title" id="searchTitle">Поиск по сайту</h2><form class="search-form" role="search" autocomplete="off"><span class="search-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span><input type="search" name="q" id="searchInput" class="search-input" placeholder="Например: Cyberpunk 2077" aria-label="Поисковый запрос" aria-autocomplete="list" aria-controls="searchResults" aria-expanded="false"><button type="submit" class="search-submit">Найти</button></form><div class="search-results" id="searchResults" role="listbox" aria-label="Результаты поиска"></div><div class="search-hints" id="searchHints"><span class="search-hints-label">Популярное:</span><span class="search-hint" data-query="onimusha">Onimusha</span><span class="search-hint" data-query="resident evil">Resident Evil</span><span class="search-hint" data-query="cyberpunk">Cyberpunk</span><span class="search-hint" data-query="silent hill">Silent Hill</span></div></div></div><div class="toast" id="toast" role="status" aria-live="polite" aria-atomic="true"></div>';

    var FOOTER_HTML = '<footer><div class="footer-content"><div class="footer-section"><h3>🎮 FragCompass</h3><p>Честные обзоры игр, рейтинги и топ-10 релизов года — без воды и рекламных бюджетов.</p><div class="social-icons"><a href="https://www.youtube.com/@fragcompass" class="social-icon" title="YouTube" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1 31.6 31.6 0 0 0 .5-5.8 31.6 31.6 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6z"/></svg></a><a href="https://t.me/fragcompass" class="social-icon" title="Telegram" aria-label="Telegram" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg></a><a href="https://vk.com/fragcompass" class="social-icon" title="VKontakte" aria-label="VKontakte" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.16 17.5c-5.6 0-8.79-3.83-8.92-10.19h2.8c.09 4.67 2.15 6.65 3.78 7.06V7.31h2.64v4.03c1.61-.17 3.3-2 3.87-4.03h2.64c-.44 2.5-2.27 4.33-3.58 5.09 1.31.62 3.39 2.21 4.18 5.1h-2.9c-.62-1.92-2.16-3.4-4.21-3.61v3.61h-.3z"/></svg></a></div></div><div class="footer-section"><h3>Разделы</h3><ul><li><a href="/">Главная</a></li><li><a href="/reviews">Обзоры</a></li><li><a href="/ratings">Рейтинги</a></li><li><a href="/news">Новости</a></li><li><a href="/quiz">Квиз</a></li><li><a href="/compare">Сравнение игр</a></li><li><a href="https://fragcompass.ru/authors/editorial">О нас</a></li><li><a href="/methodology">Методика оценок</a></li></ul></div></div><div class="footer-bottom"><p>&copy; 2026 FragCompass. Все права защищены. | Сайт создан с любовью к играм 🎮</p></div></footer><button class="back-to-top" type="button" id="backToTop" aria-label="Наверх"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg></button>';    
    var SKIP_LINK_HTML = '<a href="#main" class="skip-link">Перейти к основному контенту</a>';

    // ═══ 2. ВСТАВКА ХЕДЕРА, ПОИСКА И ФУТЕРА ═══
    function injectLayout() {
        if (document.querySelector('.site-header')) return;
        if (!document.body) return;

        if (!document.querySelector('.skip-link')) {
            document.body.insertAdjacentHTML('afterbegin', SKIP_LINK_HTML);
        }

        var placeholder = document.getElementById('header-placeholder');
        if (placeholder) {
            placeholder.outerHTML = HEADER_HTML + SEARCH_HTML;
        } else {
            var wrap = document.createElement('div');
            wrap.id = 'header-placeholder';
            wrap.style.minHeight = '64px';
            document.body.insertAdjacentElement('afterbegin', wrap);
            wrap.outerHTML = HEADER_HTML + SEARCH_HTML;
        }

        if (!document.querySelector('footer')) {
            document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);
        }

        initScripts();
    }

    // ═══ 3. ЛОГИКА (МЕНЮ, ПОИСК, КНОПКА НАВЕРХ) ═══
    function initScripts() {
        window.showToast = function (msg, dur) {
            var el = document.getElementById('toast');
            if (!el) return;
            el.textContent = msg;
            el.classList.add('show');
            clearTimeout(el._t);
            el._t = setTimeout(function () { el.classList.remove('show'); }, dur || 2200);
        };

        var header = document.getElementById('siteHeader');
        if (header) {
            var onScroll = function () {
                header.classList.toggle('scrolled', window.scrollY > 20);
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }

        var burger = document.getElementById('burgerBtn');
        var mobileMenu = document.getElementById('mobileMenu');
        if (burger && mobileMenu) {
            burger.addEventListener('click', function (e) {
                e.preventDefault();
                var open = mobileMenu.classList.toggle('open');
                burger.classList.toggle('active', open);
                burger.setAttribute('aria-expanded', String(open));
            });
        }

        var path = window.location.pathname;
        document.querySelectorAll('.nav-link').forEach(function (link) {
            var href = link.getAttribute('href');
            if (!href) return;
            link.classList.remove('active');
            if (href !== '/' && path.indexOf(href) === 0) link.classList.add('active');
            else if (href === '/' && path === '/') link.classList.add('active');
        });

        // ПОИСК
        var searchBtn = document.getElementById('searchBtn');
        var searchModal = document.getElementById('searchModal');
        var searchInput = document.getElementById('searchInput');
        var searchResults = document.getElementById('searchResults');
        var searchHints = document.getElementById('searchHints');
        var searchForm = document.querySelector('.search-form');

        if (searchBtn && searchModal) {
            searchBtn.addEventListener('click', function () {
                searchModal.hidden = false;
                document.body.style.overflow = 'hidden';
                setTimeout(function () { if (searchInput) searchInput.focus(); }, 100);
            });
            searchModal.querySelectorAll('[data-search-close]').forEach(function (el) {
                el.addEventListener('click', function () {
                    searchModal.hidden = true;
                    document.body.style.overflow = '';
                });
            });
        }

        if (searchInput && searchResults) {
            var INDEX = window.FRAGCOMPASS_SEARCH_INDEX || [];
            var activeIndex = -1;
            function escapeHtml(str) {
                return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            }
            function highlight(text, query) {
                var safe = escapeHtml(text);
                var q = query.trim();
                if (!q) return safe;
                var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
                return safe.replace(re, '<mark>$1</mark>');
            }
            var renderResults = function (query) {
                var q = query.trim().toLowerCase();
                if (!q) {
                    searchResults.innerHTML = '';
                    searchResults.classList.remove('has-items');
                    if (searchHints) searchHints.style.display = 'flex';
                    activeIndex = -1;
                    return;
                }
                if (searchHints) searchHints.style.display = 'none';
                var matches = INDEX.filter(function (item) {
                    return item.title.toLowerCase().indexOf(q) !== -1 || (item.genre && item.genre.toLowerCase().indexOf(q) !== -1);
                }).slice(0, 8);
                if (matches.length === 0) {
                    searchResults.innerHTML = '<div style="padding:1rem; text-align:center; color:#8b95a5;">Ничего не найдено</div>';
                } else {
                    searchResults.innerHTML = matches.map(function (item, i) {
                        var thumb;
                        if (item.img) {
                            var cleanUrl = item.img.split('?')[0].replace(/^https?:\/\//, '');
                            var thumbSrc = 'https://wsrv.nl/?url=' + cleanUrl + '&w=100&h=100&fit=cover&output=webp&q=80';
                            thumb = '<img src="' + escapeHtml(thumbSrc) + '" alt="" width="44" height="44" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'search-result-emoji\',textContent:\'🎮\'}))">';
                        } else {
                            thumb = '<span class="search-result-emoji" aria-hidden="true">' + escapeHtml(item.emoji || '🎮') + '</span>';
                        }
                        return '<a href="' + escapeHtml(item.url) + '" class="search-result" data-index="' + i + '"><span class="search-result-thumb" aria-hidden="true">' + thumb + '</span><span class="search-result-body"><span class="search-result-title">' + highlight(item.title, query) + '</span><span class="search-result-genre">' + highlight(item.genre || '', query) + '</span></span></a>';
                    }).join('');
                }
                searchResults.classList.add('has-items');
                activeIndex = -1;
            };
            searchInput.addEventListener('input', function () { renderResults(this.value); });
            searchInput.addEventListener('keydown', function (e) {
                var items = searchResults.querySelectorAll('.search-result');
                if (e.key === 'ArrowDown') {
                    e.preventDefault(); if (!items.length) return;
                    activeIndex = (activeIndex + 1) % items.length;
                    items.forEach(function (el, i) { el.classList.toggle('active', i === activeIndex); });
                                       if (items[activeIndex]) items[activeIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault(); if (!items.length) return;
                    activeIndex = (activeIndex - 1 + items.length) % items.length;
                    items.forEach(function (el, i) { el.classList.toggle('active', i === activeIndex); });
                    if (items[activeIndex]) items[activeIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'Enter') {
                    if (activeIndex >= 0 && items[activeIndex]) {
                        e.preventDefault();
                        window.location.href = items[activeIndex].getAttribute('href');
                    }
                } else if (e.key === 'Escape') {
                    closeSearch();
                }
            });

            searchInput.addEventListener('search', function () {
                if (!this.value) renderResults('');
            });

            function closeSearch() {
                if (!searchModal) return;
                searchModal.hidden = true;
                document.body.style.overflow = '';
            }
            window.__fcCloseSearch = closeSearch;

            if (searchHints) {
                searchHints.querySelectorAll('.search-hint').forEach(function (hint) {
                    hint.addEventListener('click', function () {
                        var q = hint.getAttribute('data-query') || hint.textContent;
                        if (searchInput) {
                            searchInput.value = q;
                            renderResults(q);
                            searchInput.focus();
                        }
                    });
                });
            }

            if (searchForm) {
                searchForm.addEventListener('submit', function (e) {
                    e.preventDefault();
                    var first = searchResults.querySelector('.search-result');
                    if (first) window.location.href = first.getAttribute('href');
                });
            }

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && searchModal && !searchModal.hidden) closeSearch();
            });
        }

        // КНОПКА «НАВЕРХ»
        var backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', function () {
                backToTop.classList.toggle('visible', window.scrollY > 400);
            }, { passive: true });
            backToTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // ═══ 4. ЗАПУСК ═══
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectLayout);
    } else {
        injectLayout();
    }
})();
