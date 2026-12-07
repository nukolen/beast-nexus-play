// BEAST//NEXUS - GitHub Pages edition service worker
const CACHE_NAME = 'beast-nexus-v2.7';
const PRECACHE = [
 "index.html",
 "apple-touch-icon.png",
 "assets/DotGothic16.ttf",
 "assets/art-bat-v0ysk8ff.png",
 "assets/art-chara2-dcw7k8s7.png",
 "assets/art-chara2-walk-1-ap2th47t.png",
 "assets/art-chara2-walk-2-hzjct315.png",
 "assets/art-chara2-walk-3-dpmn692c.png",
 "assets/art-chara2-walk-4-rtghgx1e.png",
 "assets/art-chara3-0t8a29dy.png",
 "assets/art-chara3-walk-1-qsgz4dr2.png",
 "assets/art-chara3-walk-2-n235hmqv.png",
 "assets/art-chara3-walk-3-n11zt0k1.png",
 "assets/art-chara3-walk-4-7s9admqr.png",
 "assets/art-crystal-shot-kx0ev6af.png",
 "assets/art-darkorb.png",
 "assets/art-dragon-3ckepwpf.jpg",
 "assets/art-dragon-boss-v2.png",
 "assets/art-dragon-hand-left-v2.png",
 "assets/art-dragon-hand-left.png",
 "assets/art-dragon-hand-right-v2.png",
 "assets/art-dragon-hand-right.png",
 "assets/art-elekis-blast-1xrnj9tn.png",
 "assets/art-elekis-bolt-8cg2av5q.png",
 "assets/art-finalboss1-v2.png",
 "assets/art-finalboss1.png",
 "assets/art-finalboss2.png",
 "assets/art-flatstone-1-r9mg7te8.png",
 "assets/art-flatstone-2-jbwcerkg.png",
 "assets/art-flatstone-3-rd7yd926.png",
 "assets/art-flatstone-4-97dn7my3.png",
 "assets/art-flatstone-5-1vyrz6pk.png",
 "assets/art-flatstone-6-2d5zd020.png",
 "assets/art-flatstone-7-gbp0daxp.png",
 "assets/art-flatstone-8-fctryce4.png",
 "assets/art-fx-beam-shbtmrdp.png",
 "assets/art-fx-bolt-jknmsn50.png",
 "assets/art-fx-breath-n74bb1m3.png",
 "assets/art-fx-claw-m123m2f2.png",
 "assets/art-fx-crystalburst.png",
 "assets/art-fx-fallcrystal.png",
 "assets/art-fx-fireball-mk66m3qg.png",
 "assets/art-fx-fireexplosion-m6581mj3.png",
 "assets/art-fx-flarebomb.png",
 "assets/art-fx-flaredome.png",
 "assets/art-fx-generator-1.png",
 "assets/art-fx-generator-2.png",
 "assets/art-fx-generator-3.png",
 "assets/art-fx-generator-4.png",
 "assets/art-fx-meteor.png",
 "assets/art-fx-orb-9n9xn503.png",
 "assets/art-fx-orb-evo.png",
 "assets/art-fx-plasma-33ra9cxd.png",
 "assets/art-fx-rockspike.png",
 "assets/art-fx-senko.png",
 "assets/art-fx-shard-vq6qbkr0.png",
 "assets/art-fx-tentacle.png",
 "assets/art-golem-boss-7m4nejqe.png",
 "assets/art-hardcrystal.png",
 "assets/art-hero-ahac55kn.png",
 "assets/art-hero-walk-1-g2rv7rcd.png",
 "assets/art-hero-walk-2-1p17ccne.png",
 "assets/art-hero-walk-3-bxdqwpcq.png",
 "assets/art-hero-walk-4-6fgj6pe9.png",
 "assets/art-icedragon-boss-e603s3ds.png",
 "assets/art-icegolem-np6b1atp.png",
 "assets/art-icespike-k4m8xq2p.png",
 "assets/art-icewisp-1s69cns8.png",
 "assets/art-icewolf-p74ahr5x.png",
 "assets/art-lavagolem-9cbj5rmv.png",
 "assets/art-logo-gf12e5kj.png",
 "assets/art-neoblaze.png",
 "assets/art-neoelekis-move.png",
 "assets/art-neoelekis.png",
 "assets/art-neonexus.png",
 "assets/art-salamander-7961vgdt.png",
 "assets/art-skeleton-n8ay0ddw.png",
 "assets/art-tile-base-6r956jj9.jpg",
 "assets/art-tile-final.jpg",
 "assets/art-tile-grass-pqry4z78.jpg",
 "assets/art-tile-ice-gsc01t1m.jpg",
 "assets/art-tile-stones-wq0gs163.jpg",
 "assets/art-tile-volcano-e940cv1t.jpg",
 "assets/art-vein-crystal-4k580xa1.png",
 "assets/art-vein-gold-ckmzzfwh.png",
 "assets/art-vein-stone-pajmvh2t.png",
 "assets/art-vein2-crystal-1nkcbzdz.png",
 "assets/art-vein2-gold-br1157ah.png",
 "assets/art-vein2-stone-03kry0wq.png",
 "assets/art-vein3-crystal-1dwwfpkm.png",
 "assets/art-vein3-gold-9b5433ke.png",
 "assets/art-vein3-stone-w9reynnh.png",
 "assets/art-werewolf-p1pjq7dd.png",
 "assets/art-wisp-p0m7svbt.png",
 "assets/art-wolf-9gysyc18.png",
 "assets/bgm-boss.mp3",
 "assets/bgm-ending.mp3",
 "assets/bgm-finalboss1.mp3",
 "assets/bgm-finalboss2.mp3",
 "assets/bgm-icecave.mp3",
 "assets/bgm-volcano.mp3",
 "assets/icon-alchemy-pot.png",
 "assets/icon-core-blue.png",
 "assets/icon-core-purple.png",
 "assets/icon-core-red.png",
 "assets/icon-crystal-ef8faa1c.png",
 "assets/icon-crystal-key.png",
 "assets/icon-dragon-blue.png",
 "assets/icon-dragon-purple.png",
 "assets/icon-dragon-red.png",
 "assets/icon-gold-e4ymfanv.png",
 "assets/icon-nuko-chip.png",
 "assets/icon-stone-efzbmf2q.png"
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
