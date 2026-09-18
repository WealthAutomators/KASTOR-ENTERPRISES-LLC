import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { homedir } from "node:os";

const LIBRARY = join(homedir(), "Documents/Ecommerce-Product-Library");
const ROOT = join(import.meta.dirname, "..");

const copies = [
  // Products
  ["images/home-living/linen-bedding-set-001.jpg", "public/products/field-linen-bedding-1.jpg"],
  ["images/home-living/knit-throw-blanket-001.jpg", "public/products/merino-knit-throw-1.jpg"],
  ["images/home-living/arc-floor-lamp-001.jpg", "public/products/tripod-floor-lamp-1.jpg"],
  ["images/home-living/ceramic-plant-pot-001.jpg", "public/products/ceramic-studio-planter-1.jpg"],
  ["images/home-living/round-wall-mirror-001.jpg", "public/products/round-wall-mirror-1.jpg"],
  ["images/home-living/ceramic-vase-001.jpg", "public/products/studio-ceramic-vase-1.jpg"],
  ["images/home-living/glass-bud-vase-001.jpg", "public/products/glass-bud-vase-set-1.jpg"],
  ["images/gifts-lifestyle/scented-candle-001.jpg", "public/products/soy-jar-candle-1.jpg"],
  ["images/gifts-lifestyle/bath-towel-set-001.jpg", "public/products/hotel-cotton-towels-1.jpg"],
  ["images/home-living/laundry-hamper-001.jpg", "public/products/seagrass-laundry-hamper-1.jpg"],
  ["images/home-living/storage-box-001.jpg", "public/products/cedar-storage-chest-1.jpg"],
  ["images/home-living/woven-storage-basket-002.jpg", "public/products/lidded-woven-basket-1.jpg"],
  ["images/kitchen-dining/ceramic-mug-001.jpg", "public/products/everyday-ceramic-mug-set-1.jpg"],
  ["images/kitchen-dining/ceramic-mug-002.jpg", "public/products/studio-stoneware-mug-1.jpg"],
  ["images/kitchen-dining/kitchen-scale-001.jpg", "public/products/digital-kitchen-scale-1.jpg"],
  ["images/kitchen-dining/wooden-cutting-board-001.jpg", "public/products/bamboo-cutting-board-1.jpg"],
  ["images/kitchen-dining/tea-kettle-001.jpg", "public/products/copper-stovetop-kettle-1.jpg"],
  ["images/kitchen-dining/cutlery-set-001.jpg", "public/products/geometric-flatware-set-1.jpg"],
  ["images/gifts-lifestyle/pour-over-coffee-set-001.jpg", "public/products/pour-over-coffee-set-1.jpg"],
  ["images/travel-bags/weekender-duffel-bag-001.jpg", "public/products/canvas-weekender-1.jpg"],
  ["images/travel-bags/travel-backpack-001.jpg", "public/products/canvas-daypack-1.jpg"],
  ["images/travel-bags/messenger-bag-001.jpg", "public/products/leather-messenger-1.jpg"],
  ["images/office-desk/weekly-planner-001.jpg", "public/products/lined-desk-journal-1.jpg"],
  ["images/electronics/clip-desk-light-001.jpg", "public/products/articulating-desk-lamp-1.jpg"],
  ["images/office-desk/hardcover-notebook-002.jpg", "public/products/hardcover-notebook-1.jpg"],
  ["images/office-desk/pencil-set-001.jpg", "public/products/studio-colored-pencils-1.jpg"],
  ["images/electronics/bluetooth-speaker-001.jpg", "public/products/compact-field-speaker-1.jpg"],
  ["images/electronics/bluetooth-speaker-002.jpg", "public/products/compact-field-speaker-2.jpg"],
  ["images/electronics/turntable-001.jpg", "public/products/belt-drive-turntable-1.jpg"],
  ["images/outdoor/flashlight-001.jpg", "public/products/compact-flashlight-1.jpg"],
  ["images/outdoor/binoculars-001.jpg", "public/products/field-binoculars-1.jpg"],
  ["images/outdoor/watering-can-001.jpg", "public/products/enamel-watering-can-1.jpg"],
  ["images/outdoor/garden-tools-001.jpg", "public/products/garden-hand-tool-set-1.jpg"],
  ["images/outdoor/insulated-outdoor-bottle-001.jpg", "public/products/insulated-field-flask-1.jpg"],
  ["images/outdoor/picnic-basket-001.jpg", "public/products/wicker-picnic-basket-1.jpg"],
  ["images/fitness-wellness/yoga-mat-001.jpg", "public/products/studio-yoga-mat-1.jpg"],
  ["images/fitness-wellness/yoga-mat-002.jpg", "public/products/studio-yoga-mat-2.jpg"],
  ["images/fitness-wellness/dumbbells-001.jpg", "public/products/cast-iron-dumbbells-1.jpg"],
  ["images/fitness-wellness/aluminium-sports-bottle-001.jpg", "public/products/aluminum-sports-bottle-1.jpg"],
  ["images/fitness-wellness/jump-rope-001.jpg", "public/products/speed-jump-rope-1.jpg"],
  ["images/apparel/cotton-tshirt-001.jpg", "public/products/cotton-knit-basics-1.jpg"],
  ["images/apparel/knit-beanie-001.jpg", "public/products/wool-watch-cap-1.jpg"],
  ["images/accessories/wool-scarf-001.jpg", "public/products/cable-knit-scarf-1.jpg"],
  ["images/accessories/leather-wallet-001.jpg", "public/products/leather-bifold-wallet-1.jpg"],
  ["images/accessories/leather-belt-001.jpg", "public/products/brass-buckle-belt-1.jpg"],
  ["images/accessories/wristwatch-001.jpg", "public/products/minimal-field-watch-1.jpg"],
  ["images/gifts-lifestyle/grooming-kit-001.jpg", "public/products/traditional-shave-set-1.jpg"],
  ["images/gifts-lifestyle/chess-set-001.jpg", "public/products/wooden-chess-set-1.jpg"],
  ["images/gifts-lifestyle/soap-bar-set-001.jpg", "public/products/botanical-soap-set-1.jpg"],
  // Hero, banners, OG, categories
  ["images/home-living/linen-bedding-set-001.jpg", "public/hero/hero-1.jpg"],
  ["images/home-living/linen-bedding-set-001.jpg", "public/og.jpg"],
  ["images/travel-bags/weekender-duffel-bag-001.jpg", "public/banners/lifestyle.jpg"],
  ["images/home-living/laundry-hamper-001.jpg", "public/banners/about.jpg"],
  ["images/electronics/clip-desk-light-001.jpg", "public/banners/utility.jpg"],
  ["images/gifts-lifestyle/pour-over-coffee-set-001.jpg", "public/banners/featured.jpg"],
  ["images/home-living/linen-bedding-set-001.jpg", "public/categories/home.jpg"],
  ["images/kitchen-dining/tea-kettle-001.jpg", "public/categories/kitchen-dining.jpg"],
  ["images/electronics/clip-desk-light-001.jpg", "public/categories/workspace.jpg"],
  ["images/home-living/storage-box-001.jpg", "public/categories/organization.jpg"],
  ["images/travel-bags/weekender-duffel-bag-001.jpg", "public/categories/travel.jpg"],
  ["images/outdoor/watering-can-001.jpg", "public/categories/outdoor.jpg"],
  ["images/fitness-wellness/yoga-mat-001.jpg", "public/categories/fitness.jpg"],
  ["images/electronics/turntable-001.jpg", "public/categories/tech.jpg"],
  ["images/apparel/cotton-tshirt-001.jpg", "public/categories/apparel.jpg"],
  ["images/accessories/leather-wallet-001.jpg", "public/categories/accessories.jpg"],
];

let ok = 0;
for (const [srcRel, destRel] of copies) {
  const src = join(LIBRARY, srcRel);
  const dest = join(ROOT, destRel);
  if (!existsSync(src)) {
    console.error("MISSING SOURCE:", src);
    process.exitCode = 1;
    continue;
  }
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  ok++;
}

console.log(`Copied ${ok}/${copies.length} assets.`);
