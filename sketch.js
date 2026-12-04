const r = require("raylib");
const detective = require("./detective");
const room = require("./room");
const piano = require("./piano");
const computer = require("./computer");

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
    const computer = {
        texture: r.LoadTexture("./computer.png"),
        pos: { x: 700, y: 470 },
    };
    const table = {
        texture: r.LoadTexture("./table.png"),
        pos: { x: 750, y: 430 },
    };
    r.SetTargetFPS(50);

    return { window, detective, gameState, room, piano, computer, table };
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
    computer.drawTexture(world.computer);
    computer.drawTable(world.table);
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
