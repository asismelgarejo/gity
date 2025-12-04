<script setup lang="ts">
interface Game {
  title: string;
  year: number;
  awards: string[];
  developer?: string;
}

const gotyWinners: Game[] = [
  {
    title: 'Baldur\'s Gate 3',
    year: 2023,
    awards: ['The Game Awards', 'Golden Joystick Awards', 'GDC Awards'],
    developer: 'Larian Studios'
  },
  {
    title: 'Elden Ring',
    year: 2022,
    awards: ['The Game Awards', 'Golden Joystick Awards', 'GDC Awards', 'BAFTA Games'],
    developer: 'FromSoftware'
  },
  {
    title: 'It Takes Two',
    year: 2021,
    awards: ['The Game Awards', 'BAFTA Games', 'GDC Awards'],
    developer: 'Hazelight Studios'
  },
  {
    title: 'The Last of Us Part II',
    year: 2020,
    awards: ['The Game Awards', 'Golden Joystick Awards', 'BAFTA Games'],
    developer: 'Naughty Dog'
  },
  {
    title: 'Sekiro: Shadows Die Twice',
    year: 2019,
    awards: ['The Game Awards', 'Golden Joystick Awards', 'BAFTA Games'],
    developer: 'FromSoftware'
  }
];

// Group games by year
const gamesByYear = computed(() => {
  const grouped = new Map<number, Game[]>();
  gotyWinners.forEach(game => {
    if (!grouped.has(game.year)) {
      grouped.set(game.year, []);
    }
    grouped.get(game.year)!.push(game);
  });
  return Array.from(grouped.entries())
    .sort((a, b) => b[0] - a[0]); // Sort by year descending
});
</script>

<template>
  <div class="min-h-screen bg-goty-dark text-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-goty-gold mb-4 drop-shadow-lg">
          🏆 Game of the Year Winners 🏆
        </h1>
        <p class="text-xl text-gray-300">
          Celebrating the greatest games across the years
        </p>
      </header>

      <!-- Main Content -->
      <main class="space-y-12">
        <div v-for="[year, games] in gamesByYear" :key="year">
          <!-- Year Header -->
          <h2 class="text-3xl md:text-4xl font-bold text-goty-gold mb-6">
            {{ year }}
          </h2>

          <!-- Games Grid -->
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="game in games"
              :key="game.title"
              class="bg-goty-card rounded-lg p-6 shadow-lg hover:shadow-goty-gold/30 hover:-translate-y-1 transition-all duration-300"
            >
              <!-- Game Title -->
              <h3 class="text-2xl font-bold text-goty-gold mb-2">
                {{ game.title }}
              </h3>

              <!-- Developer -->
              <p v-if="game.developer" class="text-gray-400 mb-4">
                by {{ game.developer }}
              </p>

              <!-- Awards Badges -->
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="award in game.awards"
                  :key="award"
                  class="bg-goty-accent text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  {{ award }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="text-center mt-16 pt-8 border-t border-goty-card">
        <p class="text-gray-400">
          GOTY Tracker - A non-production showcase project
        </p>
      </footer>
    </div>
  </div>
</template>
