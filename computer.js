const r = require("raylib");

function drawTexture({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.5, r.WHITE);
}

function drawTable({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.5, r.WHITE);
}

module.exports = { drawTexture, drawTable };
