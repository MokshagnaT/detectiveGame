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
    r.InitAudioDevice();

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
        boundary: { x: 356, y: 357 },
        playlist: [
            r.LoadSound("./noteA.mp3"),
            r.LoadSound("./noteB.mp3"),
            r.LoadSound("./noteC.mp3"),
            r.LoadSound("./noteC.mp3"),
            r.LoadSound("./noteA.mp3"),
        ],
        answer: [0, 1, 2, 2, 0],
        attempt: [],
        currentNote: -1,
        state: "inactive",
    };

    const computer = {
        texture: r.LoadTexture("./computer.png"),
        pos: { x: 760, y: 345 },
        boundary: { x: 625 },
        state: "inactive",
    };
    const table = {
        texture: r.LoadTexture("./table.png"),
        pos: { x: 700, y: 360 },
    };
    r.SetTargetFPS(50);

    return { window, detective, gameState, room, piano, computer, table };
}

function update(world) {
    if (world.piano.state != "done") {
        if (
            detective.isOverlappingPiano(world.detective, world.piano) &&
            world.piano.state !== "play" &&
            world.piano.state !== "listen"
        ) {
            world.piano.state = "active";
        }
        if (!detective.isOverlappingPiano(world.detective, world.piano)) {
            world.piano.state = "inactive";
        }
        piano.update(world.piano, world);
    }

    if (
        detective.isOverlappingComputer(world.detective, world.computer) &&
        world.computer.state !== "play"
    ) {
        world.computer.state = "active";
    }
    if (!detective.isOverlappingComputer(world.detective, world.computer)) {
        world.computer.state = "inactive";
    }
    computer.update(world.computer);

    detective.update(world.detective);
}

function draw(world) {
    r.BeginDrawing();

    r.ClearBackground(r.DARKBLUE);
    room.drawTexture(world.room.texture);
    piano.drawTexture(world.piano);
    detective.drawTexture(world.detective);
    computer.drawTable(world.table);
    computer.drawTexture(world.computer);
    // if (world.piano.state === "play") {
    if (world.gameState === "piano") {
        piano.drawPianoGame(world.piano);
    }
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
