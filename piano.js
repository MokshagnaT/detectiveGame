const r = require("raylib");

function drawTexture({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.5, r.WHITE);
}

function update(piano) {
    if (piano.state === "active") {
        r.DrawRectangle(327, 230, 64, 24, r.BLACK);
        r.DrawRectangle(329, 232, 60, 20, r.WHITE);
        r.DrawText("PLAY", 333, 232, 20, r.BLACK);
        // change it to check getmousex and y coordinates to detect play next time
        if (r.IsKeyPressed(r.KEY_ENTER)) {
            piano.state = "play";
        }
    }
    if (piano.state === "play") {
        if (r.IsKeyPressed(r.KEY_Q)) {
            piano.state = "active";
        }
    }
    // return piano.state;
}

module.exports = { drawTexture, update };
