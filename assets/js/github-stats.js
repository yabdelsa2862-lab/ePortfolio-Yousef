// Live GitHub numbers (stars, downloads) for the project cards.
// Safe by design:
//  - only two hard-coded, unauthenticated GET requests to api.github.com, no tokens or cookies
//  - API data is only ever used as a number and written with textContent (never innerHTML)
//  - the numbers already in the HTML are the fallback, so a failure changes nothing on screen
//  - results are cached for an hour so visitors do not burn GitHub's anonymous rate limit
(function () {
    'use strict';

    var REPO = 'yabdelsa2862-lab/EmuPC';
    var API = 'https://api.github.com/repos/' + REPO;
    var KEY = 'gh-stats:' + REPO;
    var TTL = 60 * 60 * 1000;
    var TIMEOUT = 6000;

    var starEls = document.querySelectorAll('[data-gh-stars]');
    var dlEls = document.querySelectorAll('[data-gh-downloads]');
    var tagEls = document.querySelectorAll('[data-gh-version]');
    if (!starEls.length && !dlEls.length && !tagEls.length) return;

    function num(v) {
        return typeof v === 'number' && isFinite(v) && v >= 0 && v < 1e9 ? Math.floor(v) : null;
    }
    function fmt(n) {
        return n >= 10000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : n.toLocaleString('en-US');
    }
    function tag(v) {
        return typeof v === 'string' && /^v?\d+(\.\d+){0,3}$/.test(v) ? v : null;
    }
    function paint(d) {
        if (d.stars !== null) starEls.forEach(function (el) { el.textContent = fmt(d.stars); });
        if (d.downloads !== null) dlEls.forEach(function (el) { el.textContent = fmt(d.downloads); });
        if (d.version) tagEls.forEach(function (el) { el.textContent = d.version; });
    }
    function get(url) {
        var ctl = new AbortController();
        var t = setTimeout(function () { ctl.abort(); }, TIMEOUT);
        return fetch(url, { signal: ctl.signal, headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit', referrerPolicy: 'no-referrer' })
            .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    }

    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (cached && typeof cached.at === 'number') {
        paint({ stars: num(cached.stars), downloads: num(cached.downloads), version: tag(cached.version) });
        if (Date.now() - cached.at < TTL) return;
    }

    Promise.all([get(API), get(API + '/releases?per_page=100')]).then(function (res) {
        var repo = res[0], rels = res[1];
        if (!Array.isArray(rels)) return;
        var total = 0, version = null;
        rels.forEach(function (r) {
            (r.assets || []).forEach(function (a) { total += num(a.download_count) || 0; });
            if (!version && r && !r.prerelease && !r.draft) version = tag(r.tag_name);
        });
        var d = { stars: num(repo.stargazers_count), downloads: num(total), version: version };
        paint(d);
        try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), stars: d.stars, downloads: d.downloads, version: d.version })); } catch (e) {}
    }).catch(function () { /* keep whatever is on screen */ });
})();
