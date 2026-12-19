/* Portfolio content for each interactable building */
export const interactables = [
    {
        label: 'BIO',
        content: `<h2>About Me</h2>
<p>I'm a Unity developer. I work on gameplay, multiplayer and the servers behind it.</p>
<p>I lead a team of four at RootHoot on <strong class="highlight">Pongz</strong>, a live Mahjong game on Android and iOS. Before that, I made games at DeftSoft, including one you play with a real bow.</p>
<p>The castle to the east holds Pongz. The archery range holds the bow.</p>
<p><strong>Current:</strong> Team Lead, RootHoot Pvt Ltd (Remote)<br><strong>Previous:</strong> Game Developer, DeftSoft</p>`,
    },
    {
        label: 'SKILLS',
        content: `<h2>What I Do</h2>
<p><strong class="highlight">Gameplay</strong><br>Rules, scoring and AI opponents in Unity and C#.</p><br>
<p><strong class="highlight">Multiplayer</strong><br>Game servers, client networking, reconnects and matchmaking. Node.js, TypeScript, Socket.IO, MongoDB and Redis.</p><br>
<p><strong class="highlight">Live games</strong><br>Events, missions, shop and payments that change without an app update.</p><br>
<p><strong class="highlight">Engines and tools</strong><br>A 2D engine in C++, hot reload for Unity, and a UI framework.</p>`,
    },
    {
        label: 'TECH',
        content: `<h2>Tools I Use</h2>
<div class="popup-tags">
    <span class="t-lang">C#</span><span class="t-lang">TypeScript</span>
    <span class="t-lang">C++</span><span class="t-engine">Unity</span>
    <span class="t-engine">Unreal</span><span class="t-infra">Node.js</span>
    <span class="t-infra">Express</span><span class="t-infra">MongoDB</span>
    <span class="t-infra">Redis</span><span class="t-infra">Socket.IO</span>
    <span class="t-devops">App Engine</span><span class="t-devops">Cloudflare R2</span>
    <span class="t-devops">OpenCV</span><span class="t-devops">Arduino</span>
</div>
<p style="font-size:10px;color:#6a5a4a;margin-top:10px;">C# and TypeScript power the castle. C++ built the engine tower. The forge runs on Roslyn and MonoMod. Follow the wind east to see them in action.</p>`,
    },
    {
        label: 'PONGZ',
        content: `<span class="popup-badge">LIVE ON ANDROID AND IOS</span>
<h2>Pongz</h2>
<p>A multiplayer Mahjong game. I lead the team of four that builds it, and wrote much of its core.</p>
<ul>
    <li><strong>Game core:</strong> most of the rules and scoring engine, and the AI opponents</li>
    <li><strong>Multiplayer:</strong> the game server, Unity networking, ranked play and matchmaking</li>
    <li><strong>Reconnects:</strong> 10 disconnect scenarios, and players return to the same match</li>
    <li><strong>Live content:</strong> items, prices and events change with no app update</li>
    <li><strong>Payments:</strong> Apple and Google purchases, where each receipt works only once</li>
</ul>
<p class="story-cue">Press <strong>[F]</strong> for how it was built.</p>
<div class="popup-pills"><span>Unity 6</span><span>C#</span><span>TypeScript</span><span>Socket.IO</span><span>MongoDB</span><span>Redis</span></div>
<div class="popup-links">
    <a href="https://play.google.com/store/apps/details?id=com.pixelstackstudios.pongz" target="_blank" class="popup-link">Play Store &rarr;</a>
    <a href="https://apps.apple.com/in/app/pongz-sg-mahjong/id6755418562" target="_blank" class="popup-link">App Store &rarr;</a>
</div>`,
    },
    {
        label: 'FINGER_ROYALE',
        content: `<h2>Finger Royale</h2>
<p>My first game at DeftSoft. Keep your finger on the board and stay alive. Leave the safe zone and you are out.</p>
<video class="popup-video" src="videos/finger-royale-play.mp4" poster="videos/finger-royale-play.jpg" controls muted loop playsinline preload="none" aria-label="Finger Royale gameplay"></video>
<ul>
    <li><strong>Bombs:</strong> they land at random, so move</li>
    <li><strong>Lines:</strong> a whole row and column turn deadly</li>
    <li><strong>Colours:</strong> four colours fill the board, and only the one shown is safe</li>
</ul>
<p>I also wrote a 25-chapter course on building an endless runner in Unity.</p>
<div class="popup-pills"><span>Unity</span><span>C#</span><span>Mobile</span></div>
<a href="https://nimritagames.com/infinite-runner/" target="_blank" class="popup-link">Runner Course &rarr;</a>`,
    },
    {
        label: 'ENGINE',
        content: `<h2>Nimirta Engine</h2>
<p>A 2D game engine I wrote in C++ and SFML, to learn what happens between the code and the screen.</p>
<p>It has its own physics, and a Pong game with three levels of AI to prove it works.</p>
<p class="story-cue">Press <strong>[F]</strong> for how the physics works.</p>
<div class="popup-pills"><span>C++</span><span>SFML</span><span>Physics</span></div>
<a href="https://github.com/nimritagames/NimirtaEngine" target="_blank" class="popup-link">GitHub &rarr;</a>`,
    },
    {
        label: 'RECURVE',
        content: `<h2>Recurve</h2>
<p>An archery game you play with a <strong class="highlight">real bow and real arrows</strong>. A projector puts the target on the wall. You shoot it. It scores you.</p>
<video class="popup-video" src="videos/recurve.mp4" poster="videos/recurve.jpg" controls muted loop playsinline preload="none" aria-label="Recurve being played with a real bow"></video>
<p>Up to four players take turns, and the game knows whose arrow is whose. There are targets, balloons and cans to knock down.</p>
<p>I built it alone at DeftSoft.</p>
<p class="story-cue">Press <strong>[F]</strong> for how it finds the arrow.</p>
<div class="popup-pills"><span>Unity</span><span>OpenCV</span><span>Arduino</span></div>`,
    },
    {
        label: 'SYSTEMS',
        content: `<h2>Reusable Systems</h2>
<p><strong class="highlight">Shared Unity systems</strong><br>Event bus, message bus, popups and pause. I wrote them for Pongz, and the whole team uses them.</p>
<p><strong class="highlight">FlowUI</strong><br>An open-source Unity UI framework. It generates the UI code and comes with a visual editor.</p>
<div class="popup-pills"><span>C#</span><span>Unity</span><span>Open Source</span></div>
<div class="popup-links">
    <a href="https://github.com/nimritagames/Unity-FlowUI" target="_blank" class="popup-link">FlowUI GitHub &rarr;</a>
    <a href="https://nimritagames.com/flowui/" target="_blank" class="popup-link">FlowUI Docs &rarr;</a>
</div>`,
    },
    {
        label: 'INSTA_RELOAD',
        content: `<h2>7 Milliseconds</h2>
<p class="popup-metrics">100x Faster Than Unity's Default</p>
<p>Unity's domain reload takes 3-5 seconds and destroys all game state. The answer: a 5-stage IL pipeline that patches running code without Unity knowing.</p>
<p>Detect &rarr; Analyze &rarr; Compile (Roslyn) &rarr; Patch (MonoMod) &rarr; Dispatch.</p>
<ul>
    <li>Dual compilation: Debug path (7ms) vs Release path (700ms)</li>
    <li>IL-level method patching via MonoMod runtime detours</li>
    <li>Blocks Unity's compilation pipeline to prevent race conditions</li>
</ul>
<p class="story-cue">Press <strong>[F]</strong> for the full development story \u2014 three failed attempts before the breakthrough.</p>
<div class="popup-pills"><span>C#</span><span>Roslyn</span><span>MonoMod</span><span>Mono.Cecil</span><span>IL Patching</span></div>
<a href="https://github.com/nimritagames/Insta_Reload" target="_blank" class="popup-link">GitHub &rarr;</a>`,
    },
    {
        label: 'CONTACT',
        content: `<h2>Let's Talk</h2>
<p>I'm a Unity developer who likes multiplayer, live games and strange hardware. If you are building something like that, I'd like to hear about it.</p>
<div class="contact-grid">
    <a href="mailto:kamshu00@gmail.com" class="contact-card"><small>EMAIL</small><span>kamshu00@gmail.com</span></a>
    <a href="https://www.linkedin.com/in/amritanshu-kumar-/" target="_blank" class="contact-card"><small>LINKEDIN</small><span>amritanshu-kumar</span></a>
    <a href="https://github.com/KAmshu07" target="_blank" class="contact-card"><small>GITHUB</small><span>KAmshu07</span></a>
    <a href="tel:+917903734532" class="contact-card"><small>PHONE</small><span>+91 7903734532</span></a>
    <a href="Amritanshu_Kumar_Resume.pdf" target="_blank" download class="contact-card"><small>RESUME</small><span>Download PDF &darr; <span class="story-cue" style="font-size:9px;color:#9a8a7a;margin-left:8px">[E] view here</span></span></a>
</div>`,
    },
];
