facts.push(
    '🎮 Game Boy wyszedł w 1989 roku.',
    '🌐 Adres strony to tak naprawdę nakładka na numer IP.',
    '🧱 Minecraft należy do Microsoftu od 2014.',
    '📱 Pierwszy telefon z Androidem pokazano w 2008.',
    '🍏 Pierwszego iPada pokazano w 2010.',
    '🎧 Pierwszy Walkman wyszedł w 1979.',
    '💿 Płyty CD weszły do sklepów w 1982.',
    '🕹️ Konami Code to: góra, góra, dół, dół, lewo, prawo, lewo, prawo, B, A.',
    '🐧 Większość serwerów w internecie działa na Linuksie.',
    '🤖 Android też siedzi na jądrze Linuksa.',
    '🔎 Google powstało w 1998 roku.',
    '📘 Facebook ruszył w 2004.',
    '💬 Discord wystartował w 2015.',
    '🎮 Nintendo Switch wyszedł w 2017.',
    '🖥️ Pierwszy Windows pojawił się w 1985.',
    '🔌 USB powstało, żeby skończyć z bałaganem w kablach.',
    '🛰️ Sputnik 1 poleciał w kosmos w 1957.',
    '🌕 Pierwsi ludzie stanęli na Księżycu w 1969.',
    '⌨️ Wypukłe kreski na F i J pomagają pisać bez patrzenia.',
    '🔋 Za baterie litowo-jonowe przyznano Nobla w 2019.'
);

(() => {
    function rain(icons, count) {
        for (let i = 0; i < count; i++) {
            const el = document.createElement('span');
            el.textContent = icons[i % icons.length];
            el.style.cssText = 'position:fixed;bottom:-40px;z-index:5;pointer-events:none;font-size:30px;left:' + Math.random() * 92 + 'vw';
            document.body.appendChild(el);
            el.animate([{ transform:'none' }, { transform:'translate(' + (Math.random() * 120 - 60) + 'px,-115vh)' }],
                { duration:1800 + Math.random() * 1500, delay:Math.random() * 600, fill:'forwards' }).onfinish = () => el.remove();
        }
    }

    const photo = document.getElementById('photo');
    photo.style.webkitTouchCallout = 'none';
    photo.style.userSelect = 'none';
    photo.addEventListener('contextmenu', e => e.preventDefault());
    let hold, held = false;
    photo.addEventListener('pointerdown', () => {
        held = false;
        hold = setTimeout(() => {
            held = true;
            photo.animate([{ transform:'rotateY(0)' }, { transform:'rotateY(1080deg)' }], 1400);
            rain(['😎', '✨', '📸'], 30);
        }, 1200);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => photo.addEventListener(n, () => clearTimeout(hold)));
    photo.addEventListener('click', e => { if (held) e.stopImmediatePropagation(); held = false; }, true);

    let clicks = 0;
    document.getElementById('fact').addEventListener('click', () => {
        if (++clicks % 10 === 0) rain(['🧠', '🤯', '🏆'], 40);
    });
})();
