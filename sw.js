// BEAST//NEXUS - GitHub Pages edition service worker
const CACHE_NAME = 'beast-nexus-v3.3.0';
const PRECACHE = [
 "index.html",
 "apple-touch-icon.png",
 "assets/DotGothic16.ttf",
 "assets/art-archcore-blue7.png",
 "assets/art-archcore-purple7.png",
 "assets/art-archcore-red7.png",
 "assets/art-bat-v0ysk8ff-s1.png",
 "assets/art-cerberus-body5.png",
 "assets/art-cerberus-hand-a5.png",
 "assets/art-cerberus-hand-b5.png",
 "assets/art-chara2-dcw7k8s7.png",
 "assets/art-chara2-walk-1-ap2th47t-s1.png",
 "assets/art-chara2-walk-2-hzjct315-s1.png",
 "assets/art-chara2-walk-3-dpmn692c-s1.png",
 "assets/art-chara2-walk-4-rtghgx1e-s1.png",
 "assets/art-chara3-0t8a29dy-s1.png",
 "assets/art-chara3-walk-1-qsgz4dr2-s1.png",
 "assets/art-chara3-walk-2-n235hmqv-s1.png",
 "assets/art-chara3-walk-3-n11zt0k1-s1.png",
 "assets/art-chara3-walk-4-7s9admqr-s1.png",
 "assets/art-chimera-boss4.png",
 "assets/art-crystal-shot-kx0ev6af-s1.png",
 "assets/art-darkorb-s1.png",
 "assets/art-dragon-boss-v2.png",
 "assets/art-dragon-hand-left-v2-s1.png",
 "assets/art-dragon-hand-right-v2-s1.png",
 "assets/art-elekis-blast-1xrnj9tn-s1.png",
 "assets/art-elekis-bolt-8cg2av5q.png",
 "assets/art-eroding-crystal7.png",
 "assets/art-finalboss1-v2-s1.png",
 "assets/art-finalboss2.png",
 "assets/art-flatstone-1-r9mg7te8-s1.png",
 "assets/art-flatstone-2-jbwcerkg-s1.png",
 "assets/art-flatstone-3-rd7yd926.png",
 "assets/art-flatstone-4-97dn7my3.png",
 "assets/art-flatstone-5-1vyrz6pk.png",
 "assets/art-flatstone-6-2d5zd020.png",
 "assets/art-flatstone-7-gbp0daxp.png",
 "assets/art-flatstone-8-fctryce4.png",
 "assets/art-fx-beam-shbtmrdp.png",
 "assets/art-fx-bolt-jknmsn50.png",
 "assets/art-fx-breath-n74bb1m3-s1.png",
 "assets/art-fx-claw-m123m2f2-s1.png",
 "assets/art-fx-crystalburst-s1.png",
 "assets/art-fx-fallcrystal-s1.png",
 "assets/art-fx-fireball-mk66m3qg-s1.png",
 "assets/art-fx-fireexplosion-m6581mj3.png",
 "assets/art-fx-flarebomb-s1.png",
 "assets/art-fx-flaredome.png",
 "assets/art-fx-generator-1-s1.png",
 "assets/art-fx-generator-2-s1.png",
 "assets/art-fx-generator-3-s1.png",
 "assets/art-fx-generator-4-s1.png",
 "assets/art-fx-meteor.png",
 "assets/art-fx-orb-9n9xn503-s1.png",
 "assets/art-fx-orb-evo-s1.png",
 "assets/art-fx-plasma-33ra9cxd-s1.png",
 "assets/art-fx-rockspike.png",
 "assets/art-fx-senko.png",
 "assets/art-fx-shard-vq6qbkr0-s1.png",
 "assets/art-fx-tentacle-s1.png",
 "assets/art-golem-boss-7m4nejqe.png",
 "assets/art-hardcrystal-s1.png",
 "assets/art-hero-ahac55kn-s1.png",
 "assets/art-hero-walk-1-g2rv7rcd-s1.png",
 "assets/art-hero-walk-2-1p17ccne-s1.png",
 "assets/art-hero-walk-3-bxdqwpcq-s1.png",
 "assets/art-hero-walk-4-6fgj6pe9-s1.png",
 "assets/art-icedragon-boss-e603s3ds.png",
 "assets/art-icegolem-np6b1atp-s1.png",
 "assets/art-icespike-k4m8xq2p-s1.png",
 "assets/art-icewisp-1s69cns8-s1.png",
 "assets/art-icewolf-p74ahr5x-s1.png",
 "assets/art-lavagolem-9cbj5rmv-s1.png",
 "assets/art-lizard-alpha5-s1-f1.png",
 "assets/art-lizard-beta5-s1-f1.png",
 "assets/art-lizard-gamma5-s1-f1.png",
 "assets/art-logo-gf12e5kj-s1.png",
 "assets/art-master-body6.png",
 "assets/art-master-cannon-l6.png",
 "assets/art-master-cannon-r6.png",
 "assets/art-master-wing-l6.png",
 "assets/art-master-wing-r6.png",
 "assets/art-neoblaze-s1.png",
 "assets/art-neoelekis-move-s1.png",
 "assets/art-neoelekis-s1.png",
 "assets/art-neonexus-s1.png",
 "assets/art-roundstone-1.png",
 "assets/art-roundstone-2.png",
 "assets/art-roundstone-3.png",
 "assets/art-roundstone-4.png",
 "assets/art-roundstone-5.png",
 "assets/art-roundstone-6.png",
 "assets/art-salamander-7961vgdt-s1.png",
 "assets/art-search-dragon6.png",
 "assets/art-search-icon6.png",
 "assets/art-search-laser6.png",
 "assets/art-search-wing6.png",
 "assets/art-skeleton-n8ay0ddw-s1.png",
 "assets/art-tile-base-6r956jj9-s1.jpg",
 "assets/art-tile-chamber6.jpg",
 "assets/art-tile-circuit5.jpg",
 "assets/art-tile-final.jpg",
 "assets/art-tile-grass-pqry4z78-s1.jpg",
 "assets/art-tile-ice-gsc01t1m-s1.jpg",
 "assets/art-tile-lab5-s1.jpg",
 "assets/art-tile-stones-wq0gs163-s1.jpg",
 "assets/art-tile-volcano-e940cv1t-s1.jpg",
 "assets/art-vein-crystal-4k580xa1-s1.png",
 "assets/art-vein-gold-ckmzzfwh-s1.png",
 "assets/art-vein-stone-pajmvh2t.png",
 "assets/art-vein2-crystal-1nkcbzdz-s1.png",
 "assets/art-vein2-gold-br1157ah-s1.png",
 "assets/art-vein2-stone-03kry0wq-s1.png",
 "assets/art-vein3-crystal-1dwwfpkm-s1.png",
 "assets/art-vein3-gold-9b5433ke-s1.png",
 "assets/art-vein3-stone-w9reynnh-s1.png",
 "assets/art-vein4-crystal4-s1.png",
 "assets/art-vein4-gold4-s1.png",
 "assets/art-vein4-stone4-s1.png",
 "assets/art-vein5-crystal5.png",
 "assets/art-vein5-gold5.png",
 "assets/art-vein5-stone5.png",
 "assets/art-vein6-crystal6.png",
 "assets/art-vein6-gold6.png",
 "assets/art-vein6-stone6.png",
 "assets/art-werewolf-p1pjq7dd-s1.png",
 "assets/art-window6.png",
 "assets/art-wisp-p0m7svbt-s1.png",
 "assets/art-wolf-9gysyc18-s1.png",
 "assets/art-wolf-alpha5-f1.png",
 "assets/art-wolf-beta5-f1.png",
 "assets/art-wolf-gamma5-f1.png",
 "assets/bgm-boss-s2.mp3",
 "assets/bgm-boss.mp3",
 "assets/bgm-chamber.mp3",
 "assets/bgm-circuit.mp3",
 "assets/bgm-ending.mp3",
 "assets/bgm-finalboss1.mp3",
 "assets/bgm-finalboss2.mp3",
 "assets/bgm-icecave.mp3",
 "assets/bgm-lab.mp3",
 "assets/bgm-volcano.mp3",
 "assets/icon-alchemy-pot-s1.png",
 "assets/icon-core-blue-s1.png",
 "assets/icon-core-purple-s1.png",
 "assets/icon-core-red-s1.png",
 "assets/icon-crystal-ef8faa1c-s1.png",
 "assets/icon-crystal-key-s1.png",
 "assets/icon-datacore-blue2-s1.png",
 "assets/icon-datacore-purple2-s1.png",
 "assets/icon-datacore-red2-s1.png",
 "assets/icon-dragon-blue-s1.png",
 "assets/icon-dragon-purple-s1.png",
 "assets/icon-dragon-red-s1.png",
 "assets/icon-gold-e4ymfanv-s1.png",
 "assets/icon-nuko-chip-s1.png",
 "assets/icon-stone-efzbmf2q-s1.png",
 "assets/op-sentai-540x960.mp4",
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && new URL(req.url).origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('index.html');
        return Response.error();
      });
    })
  );
});
