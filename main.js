const sketch = require("./sketch.js");
const r = require("raylib");

// const texture = r.LoadTexture("./image.png");
function loop(world) {
    while (sketch.running()) {
        if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
            console.log(r.GetMouseX(), r.GetMouseY());
        }
        sketch.update(world);
        sketch.draw(world);
    }
}

function main() {
    const world = sketch.setup();
    loop(world);
    sketch.teardown();
}

main();
