const r = require("raylib");
const detective = require("./detective");
const room = require("./room");
const piano = require("./piano");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const window = { width: 1000, height: 600 };
    const gameState = "intro";
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(window.width, window.height, "Detective Game");

    const detective = {
        texture: r.LoadTexture("./detective.png"),
        pos: { x: 400, y: 250 },
        speed: 4,
        boundary: {
            left: 0,
            right: 725,
            top: 237,
            bottom: 422,
        },
    };
    const room = { texture: r.LoadTexture("./roomBG.png") };
    const piano = {
        texture: r.LoadTexture("./piano.png"),
        pos: { x: 115, y: 220 },
    };
    r.SetTargetFPS(50);

    return { window, detective, gameState, room, piano };
}

function update(world) {
    detective.update(world.detective);
}

function draw(world) {
    r.BeginDrawing();

    r.ClearBackground(r.DARKBLUE);
    room.drawTexture(world.room.texture);
    piano.drawTexture(world.piano);
    detective.drawTexture(world.detective);

    r.EndDrawing();
}

function teardown() {
    // r.UnloadTexture(texture);
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
