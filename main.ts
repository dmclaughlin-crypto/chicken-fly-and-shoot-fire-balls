mobs.spawn(WOLF, pos(111111111111111, 11111111111111, 1111111111111111200))
gameplay.toggleDownfall()
for (let index = 0; index < 4; index++) {
    agent.move(FORWARD, 1e+22)
    blocks.place(GRASS, pos(0, 0, 0))
}
