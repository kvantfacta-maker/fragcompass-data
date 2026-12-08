/* ══════════════════════════════════════════════════════════════════════
   layout.js — v2 (патч + стили для <dialog>)
   ══════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    // ═══ 1. HTML-ШАБЛОНЫ ═══
    var HEADER_HTML = '<header class="site-header" id="siteHeader"><div class="navbar"><a href="/" class="logo" aria-label="FragCompass — на главную"><span class="logo-icon-wrap"><span class="logo-pulse"></span><span class="logo-icon"><img src="https://static.tildacdn.com/tila6330-6231-4961-a133-666337633831/logo.webp" alt="" width="42" height="42" decoding="async"></span></span><span class="logo-text">Frag<span>Compass</span></span></a><nav class="main-nav" aria-label="Основная навигация"><ul><li><a href="/reviews" class="nav-link">Обзоры</a></li><li><a href="/ratings" class="nav-link">Рейтинги</a></li><li><a href="/news" class="nav-link">Новости</a></li><li><a href="/quiz" class="nav-link">Квиз</a></li><li><a href="/compare" class="nav-link">Сравнение игр</a></li></ul></nav><div class="nav-actions"><button class="icon-btn" type="button" aria-label="Поиск" id="searchBtn"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button><button class="burger" type="button" id="burgerBtn" aria-label="Меню" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button></div></div><div class="mobile-menu" id="mobileMenu"><ul><li><a href="/reviews">Обзоры</a></li><li><a href="/ratings">Рейтинги</a></li><li><a href="/news">Новости</a></li><li><a href="/quiz">Квиз</a></li><li><a href="/compare">Сравнение игр</a></li></ul></div></header>';
    
    var SEARCH_HTML = `
    <style>
        /* Скрываем диалог, пока он не открыт */
        dialog.search-modal:not([open]) { display: none; }
        
        dialog.search-modal {
            position: fixed;
            inset: 0;
            z-index: 2000;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding: 8vh 1rem 1rem;
            background: transparent;
            border: none;
            width: 100%;
            height: 100%;
            max-width: 100%;
            max-height: 100%;
            margin: 0;
            overflow: visible;
        }
        
        dialog.search-modal::backdrop {
            background: rgba(6, 8, 14, 0.75);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
        }
        
        .search-backdrop { position: absolute; inset: 0; z-index: -1; }
        
        .search-panel { position: relative; width: 100%; max-width: 640px; background: linear-gradient(145deg, rgba(20, 25, 34, 0.98), rgba(10, 13, 20, 0.98)); border: 1px solid #232a36; border-radius: 16px; padding: 1.75rem 1.5rem 1.5rem; box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(190, 242, 100, 0.12); animation: searchSlideIn 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2); overflow: hidden; }
        .search-panel::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, #bef264, transparent); }
        @keyframes searchSlideIn { from { opacity: 0; transform: translateY(-20px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .search-close { position: absolute; top: 0.75rem; right: 0.75rem; width: 36px; height: 36px; border-radius: 50%; background: rgba(20, 25, 34, 0.7); border: 1px solid #232a36; color: #cbd5e1; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.25s ease; }
        .search-close:hover { background: rgba(190, 242, 100, 0.15); border-color: #bef264; color: #bef264; transform: rotate(90deg); }
        .search-title { font-size: 1.25rem; font-weight: 700; margin-bottom: 1rem; color: #f3f4f6; padding-right: 2.5rem; text-align: left; }
        .search-form { display: flex; align-items: center; gap: 0.5rem; background: rgba(6, 8, 14, 0.9); border: 1px solid #232a36; border-radius: 12px; padding: 0.35rem 0.35rem 0.35rem 0.9rem; transition: border-color 0.25s ease, box-shadow 0.25s ease; }
        .search-form:focus-within { border-color: #bef264; box-shadow: 0 0 0 3px rgba(190, 242, 100, 0.18); }
        .search-icon { display: inline-flex; align-items: center; color: #8b95a5; flex-shrink: 0; }
        .search-input { flex: 1; min-width: 0; padding: 0.7rem 0; background: transparent; border: none; outline: none; color: #f3f4f6; font-size: 1rem; }
        .search-input::placeholder { color: #64748b; }
        .search-submit { padding: 0.7rem 1.25rem; border-radius: 9px; border: none; background: #bef264; color: #0a0d14; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease; flex-shrink: 0; }
        .search-submit:hover { transform: translateY(-1px); background: #a3e635; box-shadow: 0 8px 20px rgba(190, 242, 100, 0.4); }
        .search-results { display: none; margin-top: 0.75rem; max-height: 340px; overflow-y: auto; border-radius: 12px; border: 1px solid #232a36; background: rgba(6, 8, 14, 0.7); }
        .search-results.has-items { display: block; }
        .search-result { display: flex; align-items: center; gap: 0.85rem; padding: 0.7rem 0.9rem; text-decoration: none; color: #cbd5e1; border-bottom: 1px solid rgba(35, 42, 54, 0.6); transition: background 0.15s ease; text-align: left; cursor: pointer; }
        .search-result:last-child { border-bottom: none; }
        .search-result:hover, .search-result.active { background: rgba(190, 242, 100, 0.1); }
        .search-result.active { box-shadow: inset 3px 0 0 #bef264; }
        .search-result-body { min-width: 0; flex: 1; }
        .search-result-title { display: block; font-size: 0.95rem; font-weight: 600; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .search-result-title mark { background: rgba(190, 242, 100, 0.35); color: #fff; padding: 0 2px; border-radius: 3px; }
        .search-result-genre { display: block; font-size: 0.8rem; color: #8b95a5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .search-result-thumb { width: 44px; height: 44px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; overflow: hidden; position: relative; border: 1px solid rgba(190, 242, 100, 0.25); background: rgba(190, 242, 100, 0.15); }
        .search-result-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .search-result-emoji { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: #bef264; color: #0a0d14; font-size: 1.2rem; }
        .search-empty { padding: 1rem; text-align: center; color: #8b95a5; font-size: 0.9rem; }
        .search-hints { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; margin-top: 1rem; }
        .search-hints-label { font-size: 0.85rem; color: #64748b; }
        .search-hint { padding: 0.3rem 0.75rem; border-radius: 999px; background: rgba(190, 242, 100, 0.08); border: 1px solid rgba(190, 242, 100, 0.25); color: #cbd5e1; text-decoration: none; font-size: 0.85rem; transition: all 0.2s ease; cursor: pointer; }
        .search-hint:hover { background: rgba(190, 242, 100, 0.2); border-color: #bef264; color: #bef264; }
    </style>
    <dialog class="search-modal" id="searchModal" aria-labelledby="searchTitle">
        <div class="search-backdrop" data-search-close></div>
        <div class="search-panel">
            <button class="search-close" type="button" aria-label="Закрыть поиск" data-search-close>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h2 class="search-title" id="searchTitle">Поиск по сайту</h2>
            <form class="search-form" role="search" autocomplete="off">
                <span class="search-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </span>
                <input type="search" name="q" id="searchInput" class="search-input" placeholder="Например: Cyberpunk 2077" aria-label="Поисковый запрос" aria-autocomplete="list" aria-controls="searchResults" aria-expanded="false">
                <button type="submit" class="search-submit">Найти</button>
            </form>
            <div class="search-results" id="searchResults" role="listbox" aria-label="Результаты поиска"></div>
            <div class="search-hints" id="searchHints">
                <span class="search-hints-label">Популярное:</span>
                <span class="search-hint" data-query="onimusha">Onimusha</span>
                <span class="search-hint" data-query="resident evil">Resident Evil</span>
                <span class="search-hint" data-query="cyberpunk">Cyberpunk</span>
                <span class="search-hint" data-query="silent hill">Silent Hill</span>
            </div>
        </div>
    </dialog>`;

    var FOOTER_HTML = '<footer><div class="footer-content"><div class="footer-section"><h3>🎮 FragCompass</h3><p>Честные обзоры игр, рейтинги и топ-10 релизов года — без воды и рекламных бюджетов.</p><div class="social-icons"><a href="https://www.youtube.com/@fragcompass" class="social-icon" title="YouTube" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1 31.6 31.6 0 0 0 .5-5.8 31.6 31.6 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6z"/></svg></a><a href="https://t.me/fragcompass" class="social-icon" title="Telegram" aria-label="Telegram" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg></a><a href="https://vk.com/fragcompass" class="social-icon" title="VKontakte" aria-label="VKontakte" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.16 17.5c-5.6 0-8.79-3.83-8.92-10.19h2.8c.09 4.67 2.15 6.65 3.78 7.06V7.31h2.64v4.03c1.61-.17 3.3-2 3.87-4.03h2.64c-.44 2.5-2.27 4.33-3.58 5.09 1.31.62 3.39 2.21 4.18 5.1h-2.9c-.62-1.92-2.16-3.4-4.21-3.61v3.61h-.3z"/></svg></a></div></div><div class="footer-section"><h3>Разделы</h3><ul><li><a href="/">Главная</a></li><li><a href="/reviews">Обзоры</a></li><li><a href="/ratings">Рейтинги</a></li><li><a href="/news">Новости</a></li><li><a href="/quiz">Квиз</a></li><li><a href="/compare">Сравнение игр</a></li><li><a href="https://fragcompass.ru/authors/editorial">О нас</a></li><li><a href="/methodology">Методика оценок</a></li></ul></div></div><div class="footer-bottom"><p>&copy; 2026 FragCompass. Все права защищены. | Сайт создан с любовью к играм 🎮</p></div></footer>';    
    var SKIP_LINK_HTML = '<a href="#main" class="skip-link">Перейти к основному контенту</a>';

    // ═══ 2. ВСТАВКА ХЕДЕРА, ПОИСКА И ФУТЕРА ═══
    function injectLayout() {
        if (window.__fcLayoutLoaded) return;
        if (document.querySelector('.site-header')) return;
        window.__fcLayoutLoaded = true;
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
            // мобильное меню закрывается по выбору пункта, иначе остаётся висеть поверх страницы
            mobileMenu.addEventListener('click', function (e) {
                if (!e.target.closest('a')) return;
                mobileMenu.classList.remove('open');
                burger.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
            });
            document.addEventListener('keydown', function (e) {
                if (e.key !== 'Escape' || !mobileMenu.classList.contains('open')) return;
                mobileMenu.classList.remove('open');
                burger.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
                burger.focus();
            });
        }

        // активный пункт: сравнение по границе сегмента пути,
        // иначе /news подсвечивал бы и /newsletter, /reviews — /reviews-2025
        var path = window.location.pathname.replace(/\/+$/, '') || '/';
        document.querySelectorAll('.nav-link').forEach(function (link) {
            var href = link.getAttribute('href');
            if (!href) return;
            var h = href.replace(/\/+$/, '') || '/';
            var isActive = h === '/' ? path === '/' : (path === h || path.indexOf(h + '/') === 0);
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'page');
        });

        // ═══ ПОИСК ═══
        // Модалка на нативном <dialog>: ловушка фокуса, Esc и возврат фокуса
        // работают из коробки, без ручного keydown-обработчика.
        var searchBtn = document.getElementById('searchBtn');
        var searchDialog = document.getElementById('searchModal');
        var searchInput = document.getElementById('searchInput');
        var searchResults = document.getElementById('searchResults');
        var searchHints = document.getElementById('searchHints');
        var searchForm = document.querySelector('.search-form');
        var activeIndex = -1;

        function escapeHtml(str) {
            return String(str == null ? '' : str)
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        }
        function regEsc(s) {
            return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }

        function highlight(text, query) {
            // Запрос экранируем так же, как текст: иначе «&», «<» ищутся,
            // но подсветка по ним не срабатывает.
            var safe = escapeHtml(text);
            var q = escapeHtml(String(query || '').trim());
            if (!q) return safe;
            return safe.replace(new RegExp('(' + regEsc(q) + ')', 'ig'), '<mark>$1</mark>');
        }

        // Индекс: берём готовый, но если CDN-файл не отдался — собираем сами,
        // чтобы поиск не отвечал «Ничего не найдено» на всё подряд.
        function buildIndex() {
            var ready = window.FRAGCOMPASS_SEARCH_INDEX;
            if (Array.isArray(ready) && ready.length) return ready;
            var games = window.FRAGCOMPASS_GAMES || [];
            var news = window.FRAGCOMPASS_NEWS_INDEX || [];
            var out = games.map(function (g) {
                return { title: g.title, genre: g.genre, url: g.url, img: g.img, emoji: '🎮' };
            });
            return out.concat(news.map(function (n) {
                return {
                    title: n.title,
                    genre: (n.categoryLabel || 'Новость') + ' · Новость',
                    url: '/news#news-' + n.id,
                    img: n.img,
                    emoji: '📰'
                };
            }));
        }

        function renderResults(query) {
            if (!searchResults) return;
            var q = String(query || '').trim().toLowerCase();
            if (!q) {
                searchResults.innerHTML = '';
                searchResults.classList.remove('has-items');
                if (searchHints) searchHints.style.display = 'flex';
                if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
                activeIndex = -1;
                return;
            }
            if (searchHints) searchHints.style.display = 'none';
            var matches = buildIndex().filter(function (item) {
                var t = String(item.title || '').toLowerCase();
                var g = String(item.genre || '').toLowerCase();
                return t.indexOf(q) !== -1 || g.indexOf(q) !== -1;
            }).slice(0, 8);

            if (!matches.length) {
                searchResults.innerHTML = '<div class="search-empty">Ничего не найдено</div>';
            } else {
                searchResults.innerHTML = matches.map(function (item, i) {
                    var thumb;
                    if (item.img) {
                        var clean = item.img.split('?')[0].replace(/^https?:\/\//, '');
                        var thumbSrc = 'https://wsrv.nl/?url=' + clean + '&w=100&h=100&fit=cover&output=webp&q=80';
                        // inline onerror убран: один обработчик на document (см. ниже)
                        thumb = '<img src="' + escapeHtml(thumbSrc) + '" alt="" width="44" height="44" loading="lazy" decoding="async" data-fc-thumb="1">';
                    } else {
                        thumb = '<span class="search-result-emoji" aria-hidden="true">' + escapeHtml(item.emoji || '🎮') + '</span>';
                    }
                    return '<a href="' + escapeHtml(item.url) + '" class="search-result" data-index="' + i + '">' +
                        '<span class="search-result-thumb" aria-hidden="true">' + thumb + '</span>' +
                        '<span class="search-result-body">' +
                            '<span class="search-result-title">' + highlight(item.title, query) + '</span>' +
                            '<span class="search-result-genre">' + highlight(item.genre || '', query) + '</span>' +
                        '</span></a>';
                }).join('');
            }
            searchResults.classList.add('has-items');
            if (searchInput) searchInput.setAttribute('aria-expanded', matches.length ? 'true' : 'false');
            activeIndex = -1;
        }

        function openSearch() {
            if (!searchDialog) return;
            document.body.classList.add('is-locked');
            if (!searchDialog.open) {
                if (typeof searchDialog.showModal === 'function') searchDialog.showModal();
                else searchDialog.setAttribute('open', '');
            }
            if (searchResults) searchResults.scrollTop = 0;
            setTimeout(function () { if (searchInput) searchInput.focus(); }, 30);
        }

        function closeSearch() {
            if (!searchDialog) return;
            if (typeof searchDialog.close === 'function' && searchDialog.open) searchDialog.close();
            else searchDialog.removeAttribute('open');
            document.body.classList.remove('is-locked');
            if (searchBtn) searchBtn.focus();
        }

        if (searchBtn) searchBtn.addEventListener('click', openSearch);

        if (searchDialog) {
            // «close» ловит и Esc (событие cancel у dialog), и программное закрытие
            searchDialog.addEventListener('close', function () {
                document.body.classList.remove('is-locked');
                if (searchInput) {
                    searchInput.value = '';
                    searchInput.setAttribute('aria-expanded', 'false');
                }
                if (searchResults) searchResults.innerHTML = '';
                if (searchHints) searchHints.style.display = 'flex';
                activeIndex = -1;
            });
            searchDialog.querySelectorAll('[data-search-close]').forEach(function (el) {
                el.addEventListener('click', closeSearch);
            });
            searchDialog.addEventListener('click', function (e) {
                if (e.target === searchDialog) closeSearch(); // клик по затемнению
            });

            // Esc ловим на document: если фокус ушёл на body, браузер сам
            // cancel не пришлёт и модалка останется висеть.
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && searchDialog.open) closeSearch();
            });

            // Нативный <dialog> не зацикливает Tab: после последнего элемента
            // фокус уходит в браузер. Замыкаем вручную.
            searchDialog.addEventListener('keydown', function (e) {
                if (e.key !== 'Tab') return;
                var items = Array.prototype.filter.call(
                    searchDialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'),
                    function (el) { return el.offsetParent !== null; }
                );
                if (!items.length) return;
                var first = items[0], last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault(); last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault(); first.focus();
                }
            });
        }

        // Один обработчик на все битые миниатюры вместо onerror в каждой ссылке
        document.addEventListener('error', function (e) {
            var img = e.target;
            if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-fc-thumb')) return;
            var span = document.createElement('span');
            span.className = 'search-result-emoji';
            span.textContent = '🎮';
            img.replaceWith(span);
        }, true);

        if (searchInput) {
            searchInput.addEventListener('input', function () { renderResults(this.value); });
            searchInput.addEventListener('keydown', function (e) {
                var items = searchResults ? searchResults.querySelectorAll('.search-result') : [];
                if (e.key === 'ArrowDown') {
                    e.preventDefault(); if (!items.length) return;
                    activeIndex = (activeIndex + 1) % items.length;
                    items.forEach(function (el, i) { el.classList.toggle('active', i === activeIndex); });
                    items[activeIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault(); if (!items.length) return;
                    activeIndex = (activeIndex - 1 + items.length) % items.length;
                    items.forEach(function (el, i) { el.classList.toggle('active', i === activeIndex); });
                    items[activeIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'Enter' && activeIndex >= 0) {
                    e.preventDefault();
                    window.location.href = items[activeIndex].getAttribute('href');
                }
            });
            searchInput.addEventListener('search', function () {
                if (!this.value) renderResults('');
            });
        }

        if (searchHints) {
            searchHints.addEventListener('click', function (e) {
                var hint = e.target.closest('.search-hint');
                if (!hint) return;
                var q = hint.getAttribute('data-query') || hint.textContent;
                if (searchInput) {
                    searchInput.value = q;
                    renderResults(q);
                    searchInput.focus();
                }
            });
        }

        if (searchForm) {
            searchForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var first = searchResults ? searchResults.querySelector('.search-result') : null;
                if (first) window.location.href = first.getAttribute('href');
            });
        }

        // Ctrl/⌘ + K
        document.addEventListener('keydown', function (e) {
            if (e.key && e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                openSearch();
            }
        });

        window.__fcCloseSearch = closeSearch;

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
