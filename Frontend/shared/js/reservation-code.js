(() => {
    "use strict";

    function parse(value) {
        const text = String(value ?? "").trim().replace(/^#+\s*/, "");
        return text.replace(/[^\d]/g, "");
    }

    function format(value) {
        const id = parse(value);
        return id ? `#${id}` : "";
    }

    window.GriyaResikCode = Object.freeze({ format, parse });
})();
