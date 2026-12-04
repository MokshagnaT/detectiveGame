const r = require("raylib");

function drawTexture({ texture, pos }) {
    r.DrawTextureEx(texture, pos, 0, 0.5, r.WHITE);
}

function drawPianoGame(piano) {
    r.DrawRectangle(170, 70, 660, 460, r.BLACK);
    r.DrawRectangle(200, 100, 600, 400, r.WHITE);
    if (piano.state === "play") {
        const isCurrentFinished =
            piano.currentNote === -1 ||
            !r.IsSoundPlaying(piano.playlist[piano.currentNote]);

        if (isCurrentFinished) {
            piano.currentNote++;
            if (piano.currentNote < piano.playlist.length) {
                console.log(piano.currentNote);
                r.PlaySound(piano.playlist[piano.currentNote]);
            } else {
                piano.state = "idle";
            }
        }
    }
}

function update(piano, world) {
    if (piano.state === "active") {
        r.DrawRectangle(327, 230, 64, 24, r.BLACK);
        r.DrawRectangle(329, 232, 60, 20, r.WHITE);
        r.DrawText("PLAY", 333, 232, 20, r.BLACK);
        // change it to check getmousex and y coordinates to detect play next time
        if (r.IsKeyPressed(r.KEY_ENTER)) {
            piano.state = "play";
            // world.gameState = "piano";
        }
    }
    if (r.IsKeyPressed(r.KEY_Q)) {
        piano.state = "active";
        world.gameState = "intro";
    }

    // make an object that contains function references to different updates based on game state
}

module.exports = { drawTexture, update, drawPianoGame };
