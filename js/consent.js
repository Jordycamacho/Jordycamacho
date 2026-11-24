(function () {
    var KEY = "jnob_analytics";
    var ID = "G-WJVPL00EDV";

    function loadAnalytics() {
        if (window.__jnobAnalyticsLoaded) return;
        window.__jnobAnalyticsLoaded = true;
        var script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
        document.head.appendChild(script);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", ID);
    }

    function choose(value) {
        try {
            localStorage.setItem(KEY, value);
        } catch (e) {
            /* el navegador puede bloquear el almacenamiento */
        }
        var banner = document.getElementById("jnob-consent");
        if (banner) banner.remove();
        if (value === "granted") loadAnalytics();
    }

    var saved = null;
    try {
        saved = localStorage.getItem(KEY);
    } catch (e) {
        saved = null;
    }
    if (saved === "granted") {
        loadAnalytics();
        return;
    }
    if (saved === "denied") return;

    var bar = document.createElement("div");
    bar.id = "jnob-consent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Cookies de analítica");
    bar.style.cssText = [
        "position:fixed", "left:16px", "right:16px", "bottom:16px", "z-index:9999",
        "max-width:720px", "margin:0 auto", "background:#131313", "color:#eee",
        "border:1px solid #C8B560", "border-radius:12px", "padding:16px",
        "font-family:Arial,sans-serif", "font-size:14px", "line-height:1.45",
        "box-shadow:0 8px 24px rgba(0,0,0,.45)"
    ].join(";");
    bar.innerHTML =
        "<p style=\"margin:0 0 12px\">Esta web solo carga Google Analytics si lo aceptas. " +
        "Si lo rechazas, no se envía esa medición. " +
        "<a href=\"privacidad.html\" style=\"color:#C8B560\">Política de privacidad</a>.</p>" +
        "<div style=\"display:flex;gap:8px;flex-wrap:wrap\">" +
        "<button type=\"button\" id=\"jnob-consent-yes\" style=\"background:#C8B560;color:#111;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer\">Aceptar</button>" +
        "<button type=\"button\" id=\"jnob-consent-no\" style=\"background:transparent;color:#eee;border:1px solid #666;border-radius:8px;padding:8px 14px;cursor:pointer\">Rechazar</button>" +
        "</div>";
    document.body.appendChild(bar);
    document.getElementById("jnob-consent-yes").addEventListener("click", function () { choose("granted"); });
    document.getElementById("jnob-consent-no").addEventListener("click", function () { choose("denied"); });
})();
