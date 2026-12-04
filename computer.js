const r = require("raylib");

function drawTexture({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.15, r.WHITE);
}

function drawTable({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.2, r.WHITE);
}

function update(computer) {
    console.log(computer.state);

    if (computer.state === "active") {
        r.DrawRectangle(327, 230, 64, 24, r.BLACK);
        r.DrawRectangle(329, 232, 60, 20, r.WHITE);
        r.DrawText("PLAY", 333, 232, 20, r.BLACK);
        // change it to check getmousex and y coordinates to detect play next time
        if (r.IsKeyPressed(r.KEY_ENTER)) {
            computer.state = "play";
        }
    }
    if (computer.state === "play") {
        if (r.IsKeyPressed(r.KEY_Q)) {
            computer.state = "active";
        }
    }
}

module.exports = { drawTexture, drawTable, update };
