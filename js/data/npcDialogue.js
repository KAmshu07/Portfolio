/* NPC dialogue lines — keyed by NPC index matching WorldBuilder order */

/* Guide NPC (index 0) dialogue tiers — changes based on visitedBuildings.size */
export const guideDialogueTiers = {
    0: [
        'Welcome to the kingdom, traveler. Every building holds a chapter.',
        'Start with the Archives nearby. They hold the origin of all this.',
        'Press SPACE and follow the wind. It knows where to go.',
    ],
    1: [
        'You are beginning to see the picture. There is much more east of here.',
        'The castle holds Pongz, a live game. Worth the walk.',
        'Every building connects to the others. Watch for the threads.',
    ],
    2: [
        'Halfway through the kingdom. The pattern is becoming clear.',
        'Try the archery range. That bow is real.',
        'The forge has a story worth reading. Press [F] when you are close.',
    ],
    3: [
        'Nearly everything explored. The Crossing lies to the south.',
        'Have you watched the arrow land yet?',
        'When you are ready, the contact house has everything you need.',
    ],
    4: [
        'The full kingdom, explored. Not many make it this far.',
        'Thank you for walking all of it.',
        'The Crossing awaits. Everything you need is at the contact house.',
    ],
};

export const npcDialogue = [
    // 0: Kingdom Ranger (Guide) — roams entire map, dialogue swapped at runtime
    guideDialogueTiers[0],
    // 1: Monk — monastery/archery/monument
    [
        'The monastery keeps the tools the whole team shares.',
        'FlowUI draws visitors from beyond the kingdom walls.',
    ],
    // 2: Woodcutter — trees, tech house
    [
        'The tech house keeps every tool he uses.',
        'C++ to TypeScript. Quite a range for one woodsman to guard.',
    ],
    // 3: Gold Carrier — monument to castle
    [
        'Every receipt at the castle works once. Only once.',
        'Four builders at the castle. One leads them.',
    ],
    // 4: Shepherd — sheep area
    [
        'Peaceful here in the Archives. Good place to begin a journey.',
        'The wind will guide you when you are ready.',
    ],
    // 5: Border Guard (Black Lancer) — perimeter
    [
        'Lose your way? The castle always lets you back to the same table.',
        'The castle keeps the clock. Nobody cheats the timer.',
    ],
    // 6: Miner — tower/barracks
    [
        'The tower was built from bedrock. C++ and SFML. Nothing borrowed.',
        'Keep your finger on the board at the barracks. Mind the bombs.',
    ],
    // 7: Gate Warrior — gate/path/tech house
    [
        'Sockets keep the gates open. Real-time, all the time.',
        'The path east leads to the proving grounds. Worth the march.',
    ],
    // 8: Lumberjack — projects district trees
    [
        'The forge heats in seven milliseconds. Blink and you miss it.',
        'Three failed attempts before the breakthrough. Persistence.',
    ],
    // 9: Builder — barracks/tower
    [
        'The barracks hold his first game. The tower was built from nothing.',
        'Same engineer, different problems. Both solved.',
    ],
    // 10: Castle Guard (Blue Warrior) — castle perimeter
    [
        'The castle changes its banners without closing its gates.',
        'Ranked warriors are matched every three seconds.',
    ],
];
