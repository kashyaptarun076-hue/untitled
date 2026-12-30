builder.teleportTo(pos(0, 0, 0))
let flower = [
"Rose",
"Marigold",
"Lily",
"Dandelion"
]
let len = flower.length
for (let index = 0; index < len; index++) {
    builder.move(FORWARD, 1)
    builder.move(UP, 1)
}
builder.tracePath(GRASS)
