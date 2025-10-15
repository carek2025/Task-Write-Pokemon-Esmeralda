import { Code2, Cpu, Palette, Map, Music, Terminal, CheckCircle, Rocket, Zap, Droplets, Mountain, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videos = [
    'videos/Pokemon-Emerald-Opening.mp4', // ← CAMBIA POR TU PRIMER VIDEO
    'videos/Pokémon-Emerald-The-Rayquaza-Cutscene.mp4'  // ← CAMBIA POR TU SEGUNDO VIDEO
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev === 0 ? 1 : 0)); // Alterna entre 0 y 1
    }, 10000); // ← 10 segundos cada video

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Hero Section - SOLO AQUÍ LOS VIDEOS */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* VIDEOS DE FONDO - SOLO EN HERO */}
        <div className="absolute inset-0">
          {/* Video 1 */}
          <video
            src={videos[0]}
            autoPlay
            muted
            loop
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              currentVideo === 0 ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* Video 2 */}
          <video
            src={videos[1]}
            autoPlay
            muted
            loop
            className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-1000 ${
              currentVideo === 1 ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {/* Overlay OSCURO - IGUAL QUE ANTES */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/50 via-teal-900/40 to-gray-900"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

        {/* Animated background orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl animate-glow"></div>
        <div className="absolute bottom-40 right-32 w-40 h-40 bg-teal-500/20 rounded-full blur-2xl animate-glow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-28 h-28 bg-cyan-500/20 rounded-full blur-2xl animate-glow" style={{ animationDelay: '4s' }}></div>

        {/* Pokémon Emerald themed decorative elements */}
        <div className="absolute top-20 left-10 opacity-30 animate-float">
          <Zap className="w-16 h-16 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
        </div>
        <div className="absolute bottom-32 right-20 opacity-30 animate-float-slow">
          <Droplets className="w-20 h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>
        <div className="absolute top-1/3 right-10 opacity-30 animate-float" style={{ animationDelay: '1s' }}>
          <Mountain className="w-24 h-24 text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">

          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent leading-tight drop-shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            Pokémon Emerald: A Software Engineering Deep Dive
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide mb-6">
            Analyzing the components of a Game Boy Advance classic
          </p>
          <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
            <div className="text-center bg-gray-900/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-emerald-500/30 hover:border-emerald-500 transition-all hover:scale-105">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">2004</div>
              <div className="text-sm text-gray-400">Release Year</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-emerald-500/30"></div>
            <div className="text-center bg-gray-900/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-emerald-500/30 hover:border-emerald-500 transition-all hover:scale-105">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">GBA</div>
              <div className="text-sm text-gray-400">Platform</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-emerald-500/30"></div>
            <div className="text-center bg-gray-900/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-emerald-500/30 hover:border-emerald-500 transition-all hover:scale-105">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">386+</div>
              <div className="text-sm text-gray-400">Pokémon</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-emerald-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Decorative separator */}
      <div className="relative h-2">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400 to-transparent blur-sm"></div>
      </div>

      {/* Planning Section - COMO ESTABA ORIGINAL */}
      <section className="py-20 px-6 bg-gray-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-glow"></div>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-transparent rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Phase 1: Planning
            </h2>
          </div>
          <p className="text-lg text-gray-300 mb-12 leading-relaxed max-w-4xl">
            The main idea for Pokémon Emerald is to be an enhanced version of its predecessors, Pokémon Ruby and Sapphire.
            It is not a completely new game, but a definitive edition. The objective is to refine the existing world,
            add new, engaging content, and fix previous issues.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <Code2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-emerald-300">Game Idea</h3>
              <p className="text-gray-400">
                An enhanced, definitive version of Pokémon Ruby & Sapphire
              </p>
            </div>

            <div className="group bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <Palette className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-emerald-300">Genre</h3>
              <p className="text-gray-400">
                JRPG (Japanese Role-Playing Game) with a focus on strategy and collection
              </p>
            </div>

            <div className="group bg-gray-800 border border-gray-700 rounded-lg p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <Rocket className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-emerald-300">Developer / Publisher</h3>
              <p className="text-gray-400">
                Game Freak / Nintendo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Production Section - COMO ESTABA ORIGINAL */}
      <section className="py-20 px-6 bg-gray-800 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '1s' }}></div>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-transparent rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Phase 2: Pre-Production
            </h2>
          </div>
          <p className="text-lg text-gray-300 mb-12 leading-relaxed max-w-4xl">
            During this stage, the developers define the core concepts. The design for Emerald focuses on expanding the story.
            Instead of just one, both enemy teams, Team Magma and Team Aqua, are central villains. This creates a more dynamic conflict.
            The legendary Pokémon Rayquaza also receives a much bigger role, which is a major selling point.
          </p>

          <div className="relative bg-gradient-to-br from-emerald-900/40 via-teal-900/20 to-gray-900 border-2 border-emerald-500/50 rounded-xl p-8 md:p-10 shadow-xl shadow-emerald-500/20 overflow-hidden hover:shadow-emerald-500/30 transition-shadow">
            <div className="absolute top-0 left-0 w-full h-1 animate-shimmer"></div>
            <h3 className="text-2xl font-bold mb-6 text-emerald-300 flex items-center gap-3">
              <Cpu className="w-8 h-8" />
              Technical Stack
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">Platform</p>
                <p className="text-white text-lg font-semibold">Nintendo Game Boy Advance (GBA)</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">CPU</p>
                <p className="text-white text-lg font-semibold">32-bit ARM7TDMI @ 16.78 MHz</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">RAM</p>
                <p className="text-white text-lg font-semibold">256 KB WRAM + 96 KB VRAM</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">Engine</p>
                <p className="text-white text-lg font-semibold">Proprietary 2D Game Engine</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-gray-400 mb-2 text-sm uppercase tracking-wider">Programming Language</p>
                <p className="text-white text-lg font-semibold">Primarily C with performance-critical modules in ARM Assembly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Section - COMO ESTABA ORIGINAL */}
      <section className="py-20 px-6 bg-gray-900 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '2s' }}></div>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-transparent rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Phase 3: Production
            </h2>
          </div>
          <p className="text-xl text-gray-400 mb-12">Building the World of Hoenn</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-gray-800 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Palette className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">2D Pixel Art & Sprites</h3>
              <p className="text-gray-400 leading-relaxed">
                The game uses beautiful and iconic 2D pixel art. The characters and Pokémon are called "sprites."
                These sprites have simple, looping animations to show actions like walking or attacking.
                This art style is not just an aesthetic choice; it is also a very efficient technique for the GBA's
                limited graphical power and memory.
              </p>
            </div>

            <div className="group bg-gray-800 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Map className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Tile-Based World Construction</h3>
              <p className="text-gray-400 leading-relaxed">
                The world of Hoenn is built using a tile-based system. This means the entire map—every town, forest,
                and cave—is constructed from a grid of small, reusable square images called "tiles." This modular approach
                is extremely important because it saves a massive amount of storage space, which was very limited on a GBA cartridge.
              </p>
            </div>

            <div className="group bg-gray-800 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Music className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Chiptune Soundtrack & Effects</h3>
              <p className="text-gray-400 leading-relaxed">
                The game has a memorable soundtrack composed of "chiptune" music. The GBA has specific sound channels
                that generate simple waveforms. Composers use these channels to create catchy melodies and sound effects.
                The sound of a Pokémon healing at a Pokémon Center is simple, but instantly recognizable.
              </p>
            </div>

            <div className="group bg-gray-800 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-2">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Terminal className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Game Logic & Algorithms</h3>
              <p className="text-gray-400 leading-relaxed">
                The code, written in C, manages everything. It handles the complex game state, which includes your character's
                position, your Pokémon team, and your inventory. It also runs the battle logic, which uses a sophisticated system
                of types, stats, and moves. A key technical component here is the Pseudo-Random Number Generator (PRNG) for
                calculating probabilities in encounters and combat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testing & Release Section - COMO ESTABA ORIGINAL */}
      <section className="py-20 px-6 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '3s' }}></div>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-transparent rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Phase 4 & 5: Testing and Launch
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-gray-900 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Testing & Balancing</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Before the game can be released, it needs rigorous testing. A Quality Assurance (QA) team at Nintendo
                plays the game for hundreds of hours. Their job is to find and report any bugs, glitches, or game-breaking exploits.
              </p>
              <p className="text-gray-400 leading-relaxed">
                They also provide feedback on the game's balance to ensure it is challenging but fair. Another critical component
                in this phase is localization. The game is translated from its original Japanese into English and many other languages,
                adapting cultural references and redesigning parts of the user interface.
              </p>
            </div>

            <div className="group bg-gray-900 border border-gray-700 rounded-xl p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Rocket className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Market Launch</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                For the pre-launch, Nintendo builds excitement through marketing strategies like revealing new information
                in gaming magazines. In Japan, the magazine CoroCoro was famous for revealing new Pokémon before the game's release.
              </p>
              <p className="text-gray-400 leading-relaxed">
                The official launch happened in 2004 in Japan and 2005 worldwide. Pokémon Emerald became a massive commercial
                success and is often considered by fans to be one of the best games in the entire series. Its success shows how
                excellent planning and solid engineering can create a masterpiece, even with technological limitations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section - COMO ESTABA ORIGINAL */}
      <section className="py-20 px-6 bg-gray-900 border-t border-emerald-500/20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl animate-glow"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent to-emerald-400 rounded-full"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Key Features of Emerald Version
            </h2>
            <div className="w-12 h-1 bg-gradient-to-l from-transparent to-emerald-400 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group bg-gradient-to-br from-emerald-900/30 to-gray-800 border border-emerald-500/30 rounded-xl p-6 text-center hover:scale-105 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/30">
              <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all" />
              <h3 className="text-xl font-bold text-emerald-300 mb-2">Battle Frontier</h3>
              <p className="text-gray-400 text-sm">Advanced post-game facility with 7 unique challenges</p>
            </div>
            <div className="group bg-gradient-to-br from-blue-900/30 to-gray-800 border border-blue-500/30 rounded-xl p-6 text-center hover:scale-105 hover:border-blue-400 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30">
              <Droplets className="w-12 h-12 text-cyan-400 mx-auto mb-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] transition-all" />
              <h3 className="text-xl font-bold text-blue-300 mb-2">Team Aqua</h3>
              <p className="text-gray-400 text-sm">Villains seeking to expand the seas with Kyogre</p>
            </div>
            <div className="group bg-gradient-to-br from-red-900/30 to-gray-800 border border-red-500/30 rounded-xl p-6 text-center hover:scale-105 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/30">
              <Mountain className="w-12 h-12 text-orange-500 mx-auto mb-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(249,115,22,0.6)] transition-all" />
              <h3 className="text-xl font-bold text-red-300 mb-2">Team Magma</h3>
              <p className="text-gray-400 text-sm">Villains seeking to expand the land with Groudon</p>
            </div>
            <div className="group bg-gradient-to-br from-emerald-900/30 to-gray-800 border border-emerald-500/30 rounded-xl p-6 text-center hover:scale-105 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/30">
              <Zap className="w-12 h-12 text-emerald-400 mx-auto mb-4 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.6)] transition-all" />
              <h3 className="text-xl font-bold text-emerald-300 mb-2">Rayquaza</h3>
              <p className="text-gray-400 text-sm">Legendary Sky High Pokémon that mediates the conflict</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - COMO ESTABA ORIGINAL */}
      <footer className="py-12 px-6 bg-gradient-to-b from-gray-900 to-gray-950 border-t border-emerald-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
            </div>
            <p className="text-gray-400 text-lg text-center">
              Presentation by <span className="text-emerald-400 font-semibold font-roboto">Carlos Enrique Tarazona Medrano</span>
              {' '}&bull;{' '}
              Course: <span className="text-emerald-400 font-semibold">Inglés Técnico</span>
            </p>
            <p className="text-gray-500 text-sm">Built with React + TypeScript + Vite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;