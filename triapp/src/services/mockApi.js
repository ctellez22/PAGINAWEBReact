export function getUser() {
  return {
    fullName: "Camilo Runner",
    bestRun: "00:38:21",
    bestSwim: "00:28:44",
    bestBike: "01:17:03",
    avatar: "https://i.pravatar.cc/120?img=12"
  };
}

function makeItems(sport) {
  const cities = ["Bogotá", "Medellín", "Cali", "Cartagena", "Barranquilla"];
  const seed = { run:"run", swim:"swim", bike:"bike" }[sport];
  return Array.from({ length: 10 }, (_, i) => ({
    id: `${sport}-${i}`,
    sport,
    distanceKm: (5 + i).toFixed(1),
    duration: `00:${25 + i}:${String((i * 7) % 60).padStart(2,"0")}`,
    city: cities[i % cities.length],
    image: `https://picsum.photos/seed/${seed}${i}/360/240`
  }));
}

export function getHomeFeed() {
  return { run: makeItems("run"), swim: makeItems("swim"), bike: makeItems("bike") };
}
