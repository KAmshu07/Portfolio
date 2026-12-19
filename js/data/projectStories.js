/* Project development stories — keyed by building label.
   To add a story: just add a new entry here. No other file changes needed. */
export const projectStories = {
    INSTA_RELOAD: {
        title: 'InstaReload',
        subtitle: 'The Forge That Never Cools',
        chapters: [
            {
                heading: 'The Problem',
                text: "Unity's domain reload takes 3-5 seconds and wipes all game state. Every code edit during Play Mode means restarting. The goal: patch running code instantly without Unity interfering.",
            },
            {
                heading: 'Attempt 1 — Hook Unity Events',
                text: "Tried using Unity's CompilationPipeline events to intercept compilation. Failed — events fire AFTER Unity already starts processing. They're notifications, not interception points.",
            },
            {
                heading: 'Attempt 2 — Outrun Unity',
                text: "If we compile faster than Unity, maybe we patch before domain reload? Both FileSystemWatchers fire from the same OS event simultaneously. Race condition — Unity always wins.",
            },
            {
                heading: 'Attempt 3 — Hide Files',
                text: "Renamed .cs to .tmp during processing to hide changes from Unity. Corrupted the project state — meta files confused, Git chaos, mid-rename domain reload crashed everything. Had to restore from backup.",
            },
            {
                heading: 'The Breakthrough',
                text: "Researching commercial hot reload tools revealed two Unity APIs: DisallowAutoRefresh() and LockReloadAssemblies(). You can't stop Unity from SEEING changes, but you CAN stop it from PROCESSING them. Block the reaction, not the detection.",
            },
            {
                heading: 'The Result',
                text: "5-stage IL pipeline: detect → analyze → compile (Roslyn) → patch (MonoMod) → dispatch. Dual compilation — Debug path for method bodies (7ms), Release path for structural changes (700ms). 90% of real-world edits take the fast path. 100x faster than Unity's default.",
            },
        ],
    },
    PONGZ: {
        title: 'Pongz',
        subtitle: 'Building a Live Game',
        chapters: [
            {
                heading: 'The Problem',
                text: "Four people play Mahjong on four phones, and phones lose signal. The game has to stay fair and keep moving anyway.",
            },
            {
                heading: 'The Server Decides',
                text: "The server runs the rules and the clock. Phones only send what the player wants to do, so nobody can cheat the timer by changing the time on their phone.",
            },
            {
                heading: 'Reconnects',
                text: "A call comes in, the app goes to the background, the train enters a tunnel. I worked through ten ways a player can drop out, so they come back to the same match with the full table in front of them.",
            },
            {
                heading: 'Ranked Play',
                text: "Players wait in one queue that is checked every 3 seconds. It looks for close ranks first, then widens the search, so nobody waits forever.",
            },
            {
                heading: 'Changing a Live Game',
                text: "Art, items, prices and events live on the server, not in the app. We can turn on a Halloween event without asking anyone to update.",
            },
            {
                heading: 'The Team',
                text: "Four of us build it. I lead the team and the releases, and stay close to the code.",
            },
        ],
    },
    ENGINE: {
        title: 'Nimirta Engine',
        subtitle: 'Starting from Zero',
        chapters: [
            {
                heading: 'Why Build One?',
                text: "Unity and Unreal do this work for you. I wanted to know what that work is.",
            },
            {
                heading: 'The Loop',
                text: "Physics runs in fixed steps, so a slow frame does not change how the ball moves. A cap on the steps stops one bad frame from freezing the game.",
            },
            {
                heading: 'Collisions',
                text: "Boxes and circles hit each other, and each hit pushes them apart with the right force. Materials decide the rest: rubber bounces, ice slides.",
            },
            {
                heading: 'The Test',
                text: "I built Pong on top of it, with two-player mode and an AI opponent at three levels.",
            },
        ],
    },
    RECURVE: {
        title: 'Recurve',
        subtitle: 'Finding a Real Arrow',
        chapters: [
            {
                heading: 'The Idea',
                text: "Use a normal bow, shoot at a projected target on a wall, and let the game score it like any other hit.",
            },
            {
                heading: 'Feeling the Hit',
                text: "An Arduino sits on the board. When an arrow lands, it feels the impact and tells the game.",
            },
            {
                heading: 'Finding the Tip',
                text: "The game takes a photo at that moment. OpenCV finds the arrow in it, works out which way it points, and marks the exact spot of the tip.",
            },
            {
                heading: 'Whose Arrow?',
                text: "Four people can play in turns. Each new arrow belongs to the player whose turn it was, so old arrows on the wall do not confuse it.",
            },
        ],
    },
};
