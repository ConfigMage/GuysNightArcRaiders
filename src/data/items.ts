export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
export type Category =
  | 'Basic Material'
  | 'Refined Material'
  | 'Advanced Material'
  | 'Topside Material'
  | 'ARC Component'
  | 'Recyclable'
  | 'Nature'
  | 'Trinket'
  | 'Weapon'
  | 'Ammo'
  | 'Consumable'
  | 'Equipment'
  | 'Modification'
  | 'Key'
  | 'Blueprint';

export type Action = 'Keep' | 'Recycle' | 'Sell';

export interface RecycleOutput {
  itemId: string;
  quantity: number;
}

export interface CraftingUse {
  recipe: string;
  quantity: number;
}

export interface Item {
  id: string;
  name: string;
  category: Category;
  rarity: Rarity;
  description: string;
  recommendedAction: Action;
  sellPrice: number;
  recyclesInto?: RecycleOutput[];
  usedIn?: CraftingUse[];
  obtainedFrom?: string[];
  questUse?: string[];
  workshopUse?: string[];
  notes?: string;
}

export const items: Item[] = [
  // ===== BASIC MATERIALS =====
  {
    id: 'metal-parts',
    name: 'Metal Parts',
    category: 'Basic Material',
    rarity: 'Common',
    description: 'Basic metallic components salvaged from the wasteland. The foundation of most crafting recipes.',
    recommendedAction: 'Keep',
    sellPrice: 50,
    usedIn: [
      { recipe: 'Workshop Upgrades', quantity: 100 },
      { recipe: 'Armor Crafting', quantity: 20 },
      { recipe: 'Weapon Repairs', quantity: 10 }
    ],
    obtainedFrom: ['Recycling most items', 'Containers', 'World spawns'],
    workshopUse: ['Refiner upgrades', 'Gunsmith upgrades', 'Utility Station'],
    notes: 'You will ALWAYS be low on Metal Parts. Prioritize items that recycle into more metal parts.'
  },
  {
    id: 'plastic-parts',
    name: 'Plastic Parts',
    category: 'Basic Material',
    rarity: 'Common',
    description: 'Lightweight plastic components used in various crafting recipes.',
    recommendedAction: 'Keep',
    sellPrice: 40,
    usedIn: [
      { recipe: 'Canister crafting', quantity: 3 },
      { recipe: 'Equipment repairs', quantity: 5 }
    ],
    obtainedFrom: ['Recycling plastic items', 'Containers'],
    notes: 'Less in demand than Metal Parts but still essential.'
  },
  {
    id: 'rubber-parts',
    name: 'Rubber Parts',
    category: 'Basic Material',
    rarity: 'Common',
    description: 'Flexible rubber materials for grips, seals, and insulation.',
    recommendedAction: 'Keep',
    sellPrice: 45,
    usedIn: [
      { recipe: 'Grip modifications', quantity: 4 },
      { recipe: 'Insulated gear', quantity: 6 }
    ],
    obtainedFrom: ['Recycling Wires', 'ARC Flex Rubber', 'Containers']
  },
  {
    id: 'fabric',
    name: 'Fabric',
    category: 'Basic Material',
    rarity: 'Common',
    description: 'Cloth material for armor padding and medical supplies.',
    recommendedAction: 'Keep',
    sellPrice: 35,
    usedIn: [
      { recipe: 'Bandages', quantity: 2 },
      { recipe: 'Armor padding', quantity: 4 }
    ],
    obtainedFrom: ['Recycling cloth items', 'ARC Thermo Lining', 'Containers']
  },
  {
    id: 'chemicals',
    name: 'Chemicals',
    category: 'Basic Material',
    rarity: 'Common',
    description: 'Various chemical compounds used in medical and explosive crafting.',
    recommendedAction: 'Keep',
    sellPrice: 55,
    usedIn: [
      { recipe: 'Medical supplies', quantity: 3 },
      { recipe: 'Explosives', quantity: 5 }
    ],
    obtainedFrom: ['Recycling Antiseptic', 'ARC Coolant', 'Containers']
  },

  // ===== TOPSIDE MATERIALS =====
  {
    id: 'battery',
    name: 'Battery',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Power source for electronic devices and equipment.',
    recommendedAction: 'Keep',
    sellPrice: 120,
    recyclesInto: [{ itemId: 'metal-parts', quantity: 2 }],
    usedIn: [
      { recipe: 'Shield Recharger', quantity: 2 },
      { recipe: 'Electronic equipment', quantity: 1 }
    ],
    obtainedFrom: ['Containers', 'World spawns', 'Recycling electronics'],
    workshopUse: ['Shield crafting'],
    notes: 'Only recycle if desperate for Metal Parts - better to keep for crafting.'
  },
  {
    id: 'wires',
    name: 'Wires',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Electrical wiring for connections and circuits.',
    recommendedAction: 'Keep',
    sellPrice: 80,
    recyclesInto: [{ itemId: 'rubber-parts', quantity: 2 }],
    usedIn: [
      { recipe: 'Electrical Components', quantity: 2 },
      { recipe: 'Electronic repairs', quantity: 1 }
    ],
    obtainedFrom: ['Containers', 'Recycling electronics']
  },
  {
    id: 'steel-spring',
    name: 'Steel Spring',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Mechanical component for weapons and equipment.',
    recommendedAction: 'Keep',
    sellPrice: 180,
    recyclesInto: [{ itemId: 'metal-parts', quantity: 3 }],
    usedIn: [
      { recipe: 'Weapon crafting', quantity: 2 },
      { recipe: 'Mechanical Components', quantity: 1 }
    ],
    obtainedFrom: ['Containers', 'World spawns']
  },
  {
    id: 'canister',
    name: 'Canister',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Storage container for gases and liquids.',
    recommendedAction: 'Keep',
    sellPrice: 150,
    recyclesInto: [{ itemId: 'plastic-parts', quantity: 3 }],
    usedIn: [
      { recipe: 'Gas grenades', quantity: 1 },
      { recipe: 'Fuel containers', quantity: 1 }
    ],
    obtainedFrom: ['Industrial areas', 'Containers']
  },
  {
    id: 'duct-tape',
    name: 'Duct Tape',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Universal repair material. Essential for field repairs.',
    recommendedAction: 'Keep',
    sellPrice: 200,
    usedIn: [
      { recipe: 'Field repairs', quantity: 1 },
      { recipe: 'Equipment crafting', quantity: 2 }
    ],
    obtainedFrom: ['Containers', 'World spawns'],
    notes: 'Never recycle - always useful for repairs.'
  },
  {
    id: 'oil',
    name: 'Oil',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Lubricant for mechanical parts and fuel source.',
    recommendedAction: 'Keep',
    sellPrice: 160,
    usedIn: [
      { recipe: 'Weapon maintenance', quantity: 1 },
      { recipe: 'Synthesized Fuel', quantity: 2 }
    ],
    obtainedFrom: ['Industrial areas', 'Vehicles']
  },
  {
    id: 'magnet',
    name: 'Magnet',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Magnetic component for advanced electronics.',
    recommendedAction: 'Keep',
    sellPrice: 280,
    usedIn: [
      { recipe: 'Augments Mk.2', quantity: 2 },
      { recipe: 'Advanced electronics', quantity: 1 }
    ],
    obtainedFrom: ['Containers', 'Industrial Magnet recycling']
  },
  {
    id: 'arc-powercell',
    name: 'ARC Powercell',
    category: 'Topside Material',
    rarity: 'Common',
    description: 'Power source harvested from ARC units. Essential for ARC-tech crafting.',
    recommendedAction: 'Keep',
    sellPrice: 270,
    usedIn: [
      { recipe: 'Shield Recharger', quantity: 1 },
      { recipe: 'ARC equipment', quantity: 2 }
    ],
    obtainedFrom: ['Destroyed ARC units', 'ARC containers']
  },
  {
    id: 'arc-alloy',
    name: 'ARC Alloy',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Advanced metallic alloy from ARC technology. Used in high-tier crafting.',
    recommendedAction: 'Keep',
    sellPrice: 450,
    usedIn: [
      { recipe: 'Shield crafting', quantity: 3 },
      { recipe: 'Advanced armor', quantity: 2 }
    ],
    obtainedFrom: ['Destroyed ARC units', 'Recycling ARC Circuitry'],
    workshopUse: ['Shield Station upgrades']
  },
  {
    id: 'arc-circuitry',
    name: 'ARC Circuitry',
    category: 'Topside Material',
    rarity: 'Rare',
    description: 'Complex circuitry from ARC units. High-value crafting material.',
    recommendedAction: 'Keep',
    sellPrice: 1000,
    recyclesInto: [{ itemId: 'arc-alloy', quantity: 2 }],
    usedIn: [
      { recipe: 'Shield crafting', quantity: 1 },
      { recipe: 'Advanced electronics', quantity: 1 }
    ],
    obtainedFrom: ['Destroyed ARC units', 'Rare containers'],
    workshopUse: ['Shield Station upgrades']
  },
  {
    id: 'arc-motion-core',
    name: 'ARC Motion Core',
    category: 'Topside Material',
    rarity: 'Rare',
    description: 'Advanced propulsion component from ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 1000,
    usedIn: [
      { recipe: 'Advanced equipment', quantity: 1 },
      { recipe: 'High-tier augments', quantity: 1 }
    ],
    obtainedFrom: ['Bastion Cell recycling', 'Rare ARC drops']
  },

  // ===== REFINED MATERIALS =====
  {
    id: 'electrical-components',
    name: 'Electrical Components',
    category: 'Refined Material',
    rarity: 'Uncommon',
    description: 'Processed electronic parts for equipment crafting.',
    recommendedAction: 'Keep',
    sellPrice: 640,
    usedIn: [
      { recipe: 'Electronic equipment', quantity: 2 },
      { recipe: 'Augments Mk.1', quantity: 1 }
    ],
    obtainedFrom: ['Crafting', 'Recycling electronics'],
    workshopUse: ['Multiple workbench upgrades']
  },
  {
    id: 'mechanical-components',
    name: 'Mechanical Components',
    category: 'Refined Material',
    rarity: 'Uncommon',
    description: 'Processed mechanical parts for weapon and armor crafting.',
    recommendedAction: 'Keep',
    sellPrice: 750,
    usedIn: [
      { recipe: 'Weapon crafting', quantity: 2 },
      { recipe: 'Armor repairs', quantity: 1 }
    ],
    obtainedFrom: ['Refiner conversion (5 Metal Parts = 1)', 'Recycling'],
    workshopUse: ['Gunsmith upgrades'],
    notes: 'The Refiner lets you convert Metal Parts into these - essential upgrade!'
  },
  {
    id: 'durable-cloth',
    name: 'Durable Cloth',
    category: 'Refined Material',
    rarity: 'Uncommon',
    description: 'Reinforced fabric for protective gear.',
    recommendedAction: 'Keep',
    sellPrice: 200,
    usedIn: [
      { recipe: 'Sterilized Bandage', quantity: 1 },
      { recipe: 'Armor crafting', quantity: 2 }
    ],
    obtainedFrom: ['Crafting', 'Containers']
  },
  {
    id: 'mod-components',
    name: 'Mod Components',
    category: 'Refined Material',
    rarity: 'Uncommon',
    description: 'Specialized parts for weapon modifications.',
    recommendedAction: 'Keep',
    sellPrice: 550,
    usedIn: [
      { recipe: 'Weapon mods', quantity: 2 },
      { recipe: 'Grip attachments', quantity: 1 }
    ],
    obtainedFrom: ['Recycling weapon mods', 'Containers']
  },
  {
    id: 'antiseptic',
    name: 'Antiseptic',
    category: 'Refined Material',
    rarity: 'Rare',
    description: 'Medical disinfectant for treating wounds.',
    recommendedAction: 'Keep',
    sellPrice: 1000,
    recyclesInto: [{ itemId: 'chemicals', quantity: 3 }],
    usedIn: [
      { recipe: 'Sterilized Bandage', quantity: 1 },
      { recipe: 'Medical Lab recipes', quantity: 1 }
    ],
    obtainedFrom: ['Medical locations', 'Rare containers'],
    questUse: ['Medical Lab crafting']
  },
  {
    id: 'crude-explosives',
    name: 'Crude Explosives',
    category: 'Refined Material',
    rarity: 'Uncommon',
    description: 'Basic explosive material for crafting grenades.',
    recommendedAction: 'Keep',
    sellPrice: 400,
    usedIn: [
      { recipe: 'Grenades', quantity: 2 },
      { recipe: 'Explosive devices', quantity: 1 }
    ],
    obtainedFrom: ['Crafting', 'Military locations']
  },
  {
    id: 'explosive-compound',
    name: 'Explosive Compound',
    category: 'Refined Material',
    rarity: 'Rare',
    description: 'Refined explosive material for powerful ordnance.',
    recommendedAction: 'Keep',
    sellPrice: 800,
    usedIn: [
      { recipe: 'Heavy explosives', quantity: 1 },
      { recipe: 'Mines', quantity: 1 }
    ],
    obtainedFrom: ['Military locations', 'Quest rewards'],
    questUse: ['Deadline quest']
  },
  {
    id: 'power-rod',
    name: 'Power Rod',
    category: 'Refined Material',
    rarity: 'Rare',
    description: 'High-capacity power conductor for advanced equipment.',
    recommendedAction: 'Keep',
    sellPrice: 1200,
    usedIn: [
      { recipe: 'Shield crafting', quantity: 1 },
      { recipe: 'Advanced ARC tech', quantity: 1 }
    ],
    obtainedFrom: ['Rare containers', 'Matriarch/Queen Reactor recycling'],
    workshopUse: ['Shield Station']
  },

  // ===== ADVANCED MATERIALS =====
  {
    id: 'advanced-electrical-components',
    name: 'Advanced Electrical Components',
    category: 'Advanced Material',
    rarity: 'Rare',
    description: 'High-grade electronic components for top-tier equipment.',
    recommendedAction: 'Keep',
    sellPrice: 1750,
    recyclesInto: [
      { itemId: 'electrical-components', quantity: 1 },
      { itemId: 'wires', quantity: 1 }
    ],
    usedIn: [
      { recipe: 'Augments Mk.2-3', quantity: 2 },
      { recipe: 'Advanced equipment', quantity: 1 }
    ],
    obtainedFrom: ['Rare containers', 'Recycling advanced items'],
    workshopUse: ['High-tier workbench upgrades'],
    questUse: ['Raider Hatch Key quest']
  },
  {
    id: 'advanced-mechanical-components',
    name: 'Advanced Mechanical Components',
    category: 'Advanced Material',
    rarity: 'Rare',
    description: 'Precision mechanical parts for advanced weapons.',
    recommendedAction: 'Keep',
    sellPrice: 1750,
    usedIn: [
      { recipe: 'Advanced weapons', quantity: 2 },
      { recipe: 'High-tier armor', quantity: 1 }
    ],
    obtainedFrom: ['Bastion Cell recycling', 'Rare containers'],
    workshopUse: ['Gunsmith Level 3']
  },
  {
    id: 'processor',
    name: 'Processor',
    category: 'Advanced Material',
    rarity: 'Rare',
    description: 'Computing chip for electronic devices.',
    recommendedAction: 'Keep',
    sellPrice: 900,
    usedIn: [
      { recipe: 'Augments Mk.2-3', quantity: 1 },
      { recipe: 'Advanced electronics', quantity: 1 }
    ],
    obtainedFrom: ['Recycling Alarm Clock', 'Electronics']
  },

  // ===== ARC COMPONENTS (from ARC enemies) =====
  {
    id: 'leaper-pulse-unit',
    name: 'Leaper Pulse Unit',
    category: 'ARC Component',
    rarity: 'Epic',
    description: 'Core component from Leaper ARC units. Required for workshop upgrades.',
    recommendedAction: 'Keep',
    sellPrice: 5000,
    usedIn: [
      { recipe: 'Workshop upgrades', quantity: 8 }
    ],
    obtainedFrom: ['Leaper ARC units'],
    workshopUse: ['Required for multiple high-tier upgrades'],
    notes: 'You need 8 of these for workshop upgrades. Never sell!'
  },
  {
    id: 'surveyor-vault',
    name: 'Surveyor Vault',
    category: 'ARC Component',
    rarity: 'Rare',
    description: 'Data storage from Surveyor ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 2000,
    usedIn: [
      { recipe: 'Workshop upgrades', quantity: 6 }
    ],
    obtainedFrom: ['Surveyor ARC units'],
    workshopUse: ['Required for workshop upgrades'],
    notes: 'You need 6 of these. Keep all you find!'
  },
  {
    id: 'hornet-driver',
    name: 'Hornet Driver',
    category: 'ARC Component',
    rarity: 'Rare',
    description: 'Flight controller from Hornet ARC drones.',
    recommendedAction: 'Keep',
    sellPrice: 2000,
    obtainedFrom: ['Hornet ARC units'],
    workshopUse: ['Workshop upgrades']
  },
  {
    id: 'wasp-driver',
    name: 'Wasp Driver',
    category: 'ARC Component',
    rarity: 'Rare',
    description: 'Propulsion system from Wasp ARC drones.',
    recommendedAction: 'Keep',
    sellPrice: 1000,
    obtainedFrom: ['Wasp ARC units'],
    workshopUse: ['Workshop upgrades']
  },
  {
    id: 'bastion-cell',
    name: 'Bastion Cell',
    category: 'ARC Component',
    rarity: 'Epic',
    description: 'Power core from Bastion ARC units. Extremely valuable.',
    recommendedAction: 'Keep',
    sellPrice: 5000,
    recyclesInto: [
      { itemId: 'arc-motion-core', quantity: 2 },
      { itemId: 'advanced-mechanical-components', quantity: 1 }
    ],
    usedIn: [
      { recipe: 'Workshop upgrades', quantity: 6 }
    ],
    obtainedFrom: ['Bastion ARC units'],
    workshopUse: ['High-tier workshop upgrades'],
    notes: 'You need 6 for upgrades. Only recycle extras!'
  },
  {
    id: 'bombardier-cell',
    name: 'Bombardier Cell',
    category: 'ARC Component',
    rarity: 'Epic',
    description: 'Explosive ordnance system from Bombardier ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 5000,
    usedIn: [
      { recipe: 'Workshop upgrades', quantity: 6 }
    ],
    obtainedFrom: ['Bombardier ARC units'],
    workshopUse: ['Workshop upgrades'],
    notes: 'You need 6 for upgrades!'
  },
  {
    id: 'rocketeer-driver',
    name: 'Rocketeer Driver',
    category: 'ARC Component',
    rarity: 'Epic',
    description: 'Targeting system from Rocketeer ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 5000,
    obtainedFrom: ['Rocketeer ARC units'],
    workshopUse: ['Workshop upgrades']
  },
  {
    id: 'snitch-scanner',
    name: 'Snitch Scanner',
    category: 'ARC Component',
    rarity: 'Rare',
    description: 'Detection array from Snitch ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 780,
    obtainedFrom: ['Snitch ARC units'],
    workshopUse: ['Security upgrades']
  },
  {
    id: 'spotter-relay',
    name: 'Spotter Relay',
    category: 'ARC Component',
    rarity: 'Uncommon',
    description: 'Communication relay from Spotter ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 550,
    obtainedFrom: ['Spotter ARC units'],
    workshopUse: ['Communication upgrades']
  },
  {
    id: 'queen-reactor',
    name: 'Queen Reactor',
    category: 'ARC Component',
    rarity: 'Legendary',
    description: 'The rarest item in the game. Dropped only by the Queen ARC boss.',
    recommendedAction: 'Keep',
    sellPrice: 15000,
    recyclesInto: [
      { itemId: 'power-rod', quantity: 1 },
      { itemId: 'magnetic-accelerator', quantity: 1 }
    ],
    usedIn: [
      { recipe: 'Legendary weapons', quantity: 1 }
    ],
    obtainedFrom: ['Queen ARC boss only'],
    notes: 'NEVER sell or recycle! Used for legendary weapon crafting.'
  },
  {
    id: 'matriarch-reactor',
    name: 'Matriarch Reactor',
    category: 'ARC Component',
    rarity: 'Legendary',
    description: 'Extremely rare power source from Matriarch ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 12000,
    recyclesInto: [
      { itemId: 'power-rod', quantity: 1 },
      { itemId: 'magnetic-accelerator', quantity: 1 }
    ],
    usedIn: [
      { recipe: 'Legendary crafting', quantity: 1 }
    ],
    obtainedFrom: ['Matriarch ARC units']
  },

  // ===== RECYCLABLES (Safe to recycle) =====
  {
    id: 'alarm-clock',
    name: 'Alarm Clock',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Old timepiece. Good source of processors and plastic.',
    recommendedAction: 'Recycle',
    sellPrice: 150,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 6 },
      { itemId: 'processor', quantity: 1 }
    ],
    obtainedFrom: ['Residential areas', 'Containers'],
    notes: 'Great for getting Processors!'
  },
  {
    id: 'broken-flashlight',
    name: 'Broken Flashlight',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Non-functional flashlight. Recycle for batteries and metal.',
    recommendedAction: 'Recycle',
    sellPrice: 180,
    recyclesInto: [
      { itemId: 'battery', quantity: 2 },
      { itemId: 'metal-parts', quantity: 6 }
    ],
    obtainedFrom: ['Containers', 'World spawns'],
    notes: 'Excellent Metal Parts yield!'
  },
  {
    id: 'cooling-fan',
    name: 'Cooling Fan',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Electronic cooling component.',
    recommendedAction: 'Recycle',
    sellPrice: 200,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 14 },
      { itemId: 'wires', quantity: 4 }
    ],
    obtainedFrom: ['Industrial areas', 'Electronics'],
    notes: 'High Plastic Parts yield.'
  },
  {
    id: 'cooling-coil',
    name: 'Cooling Coil',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Heat exchange component.',
    recommendedAction: 'Recycle',
    sellPrice: 220,
    recyclesInto: [
      { itemId: 'metal-parts', quantity: 8 }
    ],
    obtainedFrom: ['Industrial areas']
  },
  {
    id: 'deflated-football',
    name: 'Deflated Football',
    category: 'Recyclable',
    rarity: 'Common',
    description: 'Old sports equipment. Rubber source.',
    recommendedAction: 'Recycle',
    sellPrice: 50,
    recyclesInto: [
      { itemId: 'rubber-parts', quantity: 4 }
    ],
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'diving-goggles',
    name: 'Diving Goggles',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Waterproof eyewear.',
    recommendedAction: 'Recycle',
    sellPrice: 120,
    recyclesInto: [
      { itemId: 'rubber-parts', quantity: 3 },
      { itemId: 'plastic-parts', quantity: 2 }
    ],
    obtainedFrom: ['Containers']
  },
  {
    id: 'dog-collar',
    name: 'Dog Collar',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Pet accessory. Also used for Scrappy upgrades!',
    recommendedAction: 'Keep',
    sellPrice: 100,
    recyclesInto: [
      { itemId: 'fabric', quantity: 2 },
      { itemId: 'metal-parts', quantity: 1 }
    ],
    obtainedFrom: ['Residential areas'],
    notes: 'Keep for Scrappy upgrades!'
  },
  {
    id: 'expired-respirator',
    name: 'Expired Respirator',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Non-functional breathing apparatus.',
    recommendedAction: 'Recycle',
    sellPrice: 140,
    recyclesInto: [
      { itemId: 'rubber-parts', quantity: 4 },
      { itemId: 'plastic-parts', quantity: 3 }
    ],
    obtainedFrom: ['Industrial areas', 'Bunkers']
  },
  {
    id: 'industrial-battery',
    name: 'Industrial Battery',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Large capacity power cell.',
    recommendedAction: 'Recycle',
    sellPrice: 400,
    recyclesInto: [
      { itemId: 'battery', quantity: 3 },
      { itemId: 'metal-parts', quantity: 4 }
    ],
    obtainedFrom: ['Industrial areas']
  },
  {
    id: 'industrial-charger',
    name: 'Industrial Charger',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Heavy-duty charging equipment.',
    recommendedAction: 'Recycle',
    sellPrice: 450,
    recyclesInto: [
      { itemId: 'electrical-components', quantity: 2 },
      { itemId: 'wires', quantity: 3 }
    ],
    obtainedFrom: ['Industrial areas']
  },
  {
    id: 'industrial-magnet',
    name: 'Industrial Magnet',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Powerful magnetic component.',
    recommendedAction: 'Recycle',
    sellPrice: 500,
    recyclesInto: [
      { itemId: 'magnet', quantity: 2 },
      { itemId: 'metal-parts', quantity: 5 }
    ],
    obtainedFrom: ['Industrial areas']
  },
  {
    id: 'motor',
    name: 'Motor',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Electric motor component.',
    recommendedAction: 'Recycle',
    sellPrice: 250,
    recyclesInto: [
      { itemId: 'mechanical-components', quantity: 1 },
      { itemId: 'wires', quantity: 2 }
    ],
    obtainedFrom: ['Industrial areas', 'Vehicles'],
    notes: 'Good source of Mechanical Components!'
  },
  {
    id: 'portable-tv',
    name: 'Portable TV',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Small television set.',
    recommendedAction: 'Recycle',
    sellPrice: 180,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 8 },
      { itemId: 'electrical-components', quantity: 1 }
    ],
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'power-bank',
    name: 'Power Bank',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Portable charging device.',
    recommendedAction: 'Recycle',
    sellPrice: 160,
    recyclesInto: [
      { itemId: 'battery', quantity: 2 },
      { itemId: 'plastic-parts', quantity: 3 }
    ],
    obtainedFrom: ['Containers', 'Residential areas']
  },
  {
    id: 'power-cable',
    name: 'Power Cable',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Heavy-duty electrical cable.',
    recommendedAction: 'Recycle',
    sellPrice: 300,
    recyclesInto: [
      { itemId: 'battery', quantity: 2 },
      { itemId: 'wires', quantity: 2 }
    ],
    obtainedFrom: ['Industrial areas']
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Communication device.',
    recommendedAction: 'Recycle',
    sellPrice: 200,
    recyclesInto: [
      { itemId: 'electrical-components', quantity: 1 },
      { itemId: 'plastic-parts', quantity: 4 }
    ],
    obtainedFrom: ['Containers']
  },
  {
    id: 'remote-control',
    name: 'Remote Control',
    category: 'Recyclable',
    rarity: 'Common',
    description: 'Electronic controller.',
    recommendedAction: 'Recycle',
    sellPrice: 80,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 3 },
      { itemId: 'battery', quantity: 1 }
    ],
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'speaker-component',
    name: 'Speaker Component',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Audio equipment part.',
    recommendedAction: 'Recycle',
    sellPrice: 350,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 2 },
      { itemId: 'rubber-parts', quantity: 3 }
    ],
    obtainedFrom: ['Residential areas', 'Electronics']
  },
  {
    id: 'toaster',
    name: 'Toaster',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Kitchen appliance. Needed for Refiner upgrade!',
    recommendedAction: 'Keep',
    sellPrice: 150,
    recyclesInto: [
      { itemId: 'metal-parts', quantity: 6 },
      { itemId: 'wires', quantity: 2 }
    ],
    obtainedFrom: ['Residential areas', 'Kitchens'],
    workshopUse: ['Refiner Level 1 → 2 (need 3 Toasters)'],
    notes: 'KEEP! You need exactly 3 Toasters to upgrade Refiner from Level 1 to 2!'
  },

  // ===== ARC RECYCLABLES =====
  {
    id: 'arc-coolant',
    name: 'ARC Coolant',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Cooling fluid from ARC units.',
    recommendedAction: 'Recycle',
    sellPrice: 1000,
    recyclesInto: [
      { itemId: 'chemicals', quantity: 5 }
    ],
    obtainedFrom: ['Destroyed ARC units']
  },
  {
    id: 'arc-flex-rubber',
    name: 'ARC Flex Rubber',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Synthetic rubber from ARC units.',
    recommendedAction: 'Recycle',
    sellPrice: 1000,
    recyclesInto: [
      { itemId: 'rubber-parts', quantity: 6 }
    ],
    obtainedFrom: ['Destroyed ARC units']
  },
  {
    id: 'arc-performance-steel',
    name: 'ARC Performance Steel',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'High-grade metal from ARC units.',
    recommendedAction: 'Recycle',
    sellPrice: 1000,
    recyclesInto: [
      { itemId: 'metal-parts', quantity: 8 }
    ],
    obtainedFrom: ['Destroyed ARC units'],
    notes: 'Excellent Metal Parts source!'
  },
  {
    id: 'arc-synthetic-resin',
    name: 'ARC Synthetic Resin',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Synthetic plastic from ARC units.',
    recommendedAction: 'Recycle',
    sellPrice: 1000,
    recyclesInto: [
      { itemId: 'plastic-parts', quantity: 6 }
    ],
    obtainedFrom: ['Destroyed ARC units']
  },
  {
    id: 'arc-thermo-lining',
    name: 'ARC Thermo Lining',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Thermal insulation from ARC units.',
    recommendedAction: 'Recycle',
    sellPrice: 1000,
    recyclesInto: [
      { itemId: 'fabric', quantity: 5 }
    ],
    obtainedFrom: ['Destroyed ARC units']
  },
  {
    id: 'burned-arc-circuitry',
    name: 'Burned ARC Circuitry',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Damaged circuits from ARC units.',
    recommendedAction: 'Keep',
    sellPrice: 400,
    recyclesInto: [
      { itemId: 'electrical-components', quantity: 1 }
    ],
    obtainedFrom: ['Destroyed ARC units'],
    workshopUse: ['Utility Station upgrades'],
    notes: 'Keep for workshop upgrades!'
  },
  {
    id: 'broken-guidance-system',
    name: 'Broken Guidance System',
    category: 'Recyclable',
    rarity: 'Rare',
    description: 'Damaged navigation component.',
    recommendedAction: 'Recycle',
    sellPrice: 600,
    recyclesInto: [
      { itemId: 'processor', quantity: 4 }
    ],
    obtainedFrom: ['Destroyed ARC units'],
    notes: 'Great Processor source!'
  },

  // ===== RUINED ITEMS (Keep for upgrades!) =====
  {
    id: 'fried-motherboard',
    name: 'Fried Motherboard',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Destroyed circuit board. Needed for upgrades!',
    recommendedAction: 'Keep',
    sellPrice: 200,
    recyclesInto: [
      { itemId: 'electrical-components', quantity: 1 }
    ],
    obtainedFrom: ['Electronics', 'Containers'],
    workshopUse: ['Utility Station upgrades'],
    notes: 'Keep for workshop upgrades - don\'t recycle!'
  },
  {
    id: 'rusted-medical-kit',
    name: 'Rusted Shut Medical Kit',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Unusable medical supplies. Keep for upgrades!',
    recommendedAction: 'Keep',
    sellPrice: 180,
    obtainedFrom: ['Medical areas', 'Containers'],
    workshopUse: ['Utility Station upgrades'],
    notes: 'Keep for workshop upgrades!'
  },
  {
    id: 'damaged-heat-sink',
    name: 'Damaged Heat Sink',
    category: 'Recyclable',
    rarity: 'Uncommon',
    description: 'Broken cooling component. Needed for Gunsmith!',
    recommendedAction: 'Keep',
    sellPrice: 220,
    recyclesInto: [
      { itemId: 'metal-parts', quantity: 4 }
    ],
    obtainedFrom: ['Industrial areas', 'Electronics'],
    workshopUse: ['Gunsmith upgrades'],
    notes: 'Keep for Gunsmith upgrades!'
  },

  // ===== TRINKETS (Sell these!) =====
  {
    id: 'air-freshener',
    name: 'Air Freshener',
    category: 'Trinket',
    rarity: 'Common',
    description: 'Decorative item with no practical use.',
    recommendedAction: 'Sell',
    sellPrice: 100,
    obtainedFrom: ['Vehicles', 'Residential areas'],
    notes: 'Pure profit - just sell it!'
  },
  {
    id: 'film-reel',
    name: 'Film Reel',
    category: 'Trinket',
    rarity: 'Uncommon',
    description: 'Old movie film. Collector\'s item.',
    recommendedAction: 'Sell',
    sellPrice: 500,
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'fine-wristwatch',
    name: 'Fine Wristwatch',
    category: 'Trinket',
    rarity: 'Rare',
    description: 'Luxury timepiece. High value.',
    recommendedAction: 'Sell',
    sellPrice: 2500,
    obtainedFrom: ['Rare containers', 'Safes']
  },
  {
    id: 'music-box',
    name: 'Music Box',
    category: 'Trinket',
    rarity: 'Uncommon',
    description: 'Decorative musical item.',
    recommendedAction: 'Sell',
    sellPrice: 400,
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'red-coral-jewelry',
    name: 'Red Coral Jewelry',
    category: 'Trinket',
    rarity: 'Epic',
    description: 'Beautiful jewelry. Very valuable.',
    recommendedAction: 'Sell',
    sellPrice: 5000,
    obtainedFrom: ['Rare containers', 'Safes']
  },
  {
    id: 'breathtaking-snow-globe',
    name: 'Breathtaking Snow Globe',
    category: 'Trinket',
    rarity: 'Legendary',
    description: 'Rare collectible. Maximum value.',
    recommendedAction: 'Sell',
    sellPrice: 10000,
    obtainedFrom: ['Very rare spawns']
  },
  {
    id: 'rubber-duck',
    name: 'Rubber Duck',
    category: 'Trinket',
    rarity: 'Common',
    description: 'Squeaky bath toy.',
    recommendedAction: 'Sell',
    sellPrice: 75,
    obtainedFrom: ['Residential areas']
  },
  {
    id: 'silver-teaspoon-set',
    name: 'Silver Teaspoon Set',
    category: 'Trinket',
    rarity: 'Rare',
    description: 'Antique silverware.',
    recommendedAction: 'Sell',
    sellPrice: 1500,
    obtainedFrom: ['Residential areas', 'Rare containers']
  },
  {
    id: 'faded-photograph',
    name: 'Faded Photograph',
    category: 'Trinket',
    rarity: 'Common',
    description: 'Old photo with sentimental value.',
    recommendedAction: 'Sell',
    sellPrice: 50,
    obtainedFrom: ['Residential areas']
  },

  // ===== NATURE ITEMS =====
  {
    id: 'agave',
    name: 'Agave',
    category: 'Nature',
    rarity: 'Common',
    description: 'Desert plant with medicinal properties.',
    recommendedAction: 'Keep',
    sellPrice: 100,
    usedIn: [
      { recipe: 'Agave Juice', quantity: 2 },
      { recipe: 'Health restoration', quantity: 1 }
    ],
    obtainedFrom: ['Desert areas', 'Wild plants']
  },
  {
    id: 'apricot',
    name: 'Apricot',
    category: 'Nature',
    rarity: 'Common',
    description: 'Fresh fruit for stamina restoration.',
    recommendedAction: 'Keep',
    sellPrice: 80,
    usedIn: [
      { recipe: 'Fruit Mix', quantity: 1 },
      { recipe: 'Scrappy upgrades', quantity: 2 }
    ],
    obtainedFrom: ['Orchards', 'Wild trees'],
    notes: 'Keep for Scrappy upgrades!'
  },
  {
    id: 'lemon',
    name: 'Lemon',
    category: 'Nature',
    rarity: 'Common',
    description: 'Citrus fruit for crafting.',
    recommendedAction: 'Keep',
    sellPrice: 70,
    usedIn: [
      { recipe: 'Scrappy upgrades', quantity: 2 }
    ],
    obtainedFrom: ['Orchards', 'Wild trees'],
    notes: 'Keep for Scrappy upgrades!'
  },
  {
    id: 'great-mullein',
    name: 'Great Mullein',
    category: 'Nature',
    rarity: 'Uncommon',
    description: 'Medicinal herb for crafting bandages.',
    recommendedAction: 'Keep',
    sellPrice: 150,
    usedIn: [
      { recipe: 'Herbal Bandage', quantity: 1 },
      { recipe: 'Sterilized Bandage', quantity: 1 }
    ],
    obtainedFrom: ['Fields', 'Wild plants']
  },
  {
    id: 'moss',
    name: 'Moss',
    category: 'Nature',
    rarity: 'Common',
    description: 'Natural material for crafting.',
    recommendedAction: 'Keep',
    sellPrice: 40,
    usedIn: [
      { recipe: 'Crafting recipes', quantity: 2 }
    ],
    obtainedFrom: ['Forests', 'Damp areas']
  },
  {
    id: 'olives',
    name: 'Olives',
    category: 'Nature',
    rarity: 'Common',
    description: 'Mediterranean fruit.',
    recommendedAction: 'Keep',
    sellPrice: 60,
    usedIn: [
      { recipe: 'Food crafting', quantity: 2 }
    ],
    obtainedFrom: ['Orchards']
  },
  {
    id: 'assorted-seeds',
    name: 'Assorted Seeds',
    category: 'Nature',
    rarity: 'Common',
    description: 'Various plant seeds.',
    recommendedAction: 'Keep',
    sellPrice: 30,
    obtainedFrom: ['Fields', 'Containers']
  },

  // ===== EXODUS MATERIALS =====
  {
    id: 'exodus-modules',
    name: 'Exodus Modules',
    category: 'Advanced Material',
    rarity: 'Epic',
    description: 'High-tech components for top-tier crafting.',
    recommendedAction: 'Keep',
    sellPrice: 980,
    recyclesInto: [
      { itemId: 'mechanical-components', quantity: 1 },
      { itemId: 'magnet', quantity: 2 }
    ],
    usedIn: [
      { recipe: 'Exodus equipment', quantity: 1 }
    ],
    obtainedFrom: ['Exodus locations', 'Rare containers']
  },
  {
    id: 'magnetic-accelerator',
    name: 'Magnetic Accelerator',
    category: 'Advanced Material',
    rarity: 'Rare',
    description: 'Component for railgun and energy weapons.',
    recommendedAction: 'Keep',
    sellPrice: 720,
    usedIn: [
      { recipe: 'Energy weapons', quantity: 1 },
      { recipe: 'Railgun crafting', quantity: 1 }
    ],
    obtainedFrom: ['Queen/Matriarch Reactor recycling', 'Rare containers']
  },
  {
    id: 'voltage-converter',
    name: 'Voltage Converter',
    category: 'Topside Material',
    rarity: 'Rare',
    description: 'Power regulation component.',
    recommendedAction: 'Keep',
    sellPrice: 600,
    usedIn: [
      { recipe: 'Electronic equipment', quantity: 1 }
    ],
    obtainedFrom: ['Industrial areas', 'Electronics']
  },

  // ===== GUN PARTS =====
  {
    id: 'simple-gun-parts',
    name: 'Simple Gun Parts',
    category: 'Topside Material',
    rarity: 'Common',
    description: 'Basic weapon components.',
    recommendedAction: 'Keep',
    sellPrice: 200,
    usedIn: [
      { recipe: 'Basic weapons', quantity: 3 },
      { recipe: 'Weapon repairs', quantity: 1 }
    ],
    obtainedFrom: ['Recycling weapons', 'Containers']
  },
  {
    id: 'light-gun-parts',
    name: 'Light Gun Parts',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Components for light weapons.',
    recommendedAction: 'Keep',
    sellPrice: 350,
    usedIn: [
      { recipe: 'Pistol/SMG crafting', quantity: 2 }
    ],
    obtainedFrom: ['Recycling light weapons', 'Containers']
  },
  {
    id: 'medium-gun-parts',
    name: 'Medium Gun Parts',
    category: 'Topside Material',
    rarity: 'Uncommon',
    description: 'Components for medium weapons.',
    recommendedAction: 'Keep',
    sellPrice: 450,
    usedIn: [
      { recipe: 'Assault rifle crafting', quantity: 2 }
    ],
    obtainedFrom: ['Recycling medium weapons', 'Containers']
  },
  {
    id: 'heavy-gun-parts',
    name: 'Heavy Gun Parts',
    category: 'Topside Material',
    rarity: 'Rare',
    description: 'Components for heavy weapons.',
    recommendedAction: 'Keep',
    sellPrice: 600,
    usedIn: [
      { recipe: 'LMG/Sniper crafting', quantity: 2 }
    ],
    obtainedFrom: ['Recycling heavy weapons', 'Containers']
  },
  {
    id: 'complex-gun-parts',
    name: 'Complex Gun Parts',
    category: 'Topside Material',
    rarity: 'Epic',
    description: 'Advanced weapon components for high-tier weapons.',
    recommendedAction: 'Keep',
    sellPrice: 900,
    recyclesInto: [
      { itemId: 'simple-gun-parts', quantity: 3 }
    ],
    usedIn: [
      { recipe: 'Epic weapons', quantity: 2 }
    ],
    obtainedFrom: ['Recycling epic weapons', 'Rare containers']
  },

  // ===== QUEST ITEMS =====
  {
    id: 'syringe',
    name: 'Syringe',
    category: 'Refined Material',
    rarity: 'Rare',
    description: 'Medical instrument. Quest item!',
    recommendedAction: 'Keep',
    sellPrice: 500,
    obtainedFrom: ['Medical locations'],
    questUse: ['Doctor\'s Orders quest'],
    notes: 'Required for Doctor\'s Orders quest!'
  },
  {
    id: 'advanced-arc-powercell',
    name: 'Advanced ARC Powercell',
    category: 'Topside Material',
    rarity: 'Rare',
    description: 'High-capacity ARC power source.',
    recommendedAction: 'Keep',
    sellPrice: 640,
    recyclesInto: [
      { itemId: 'arc-powercell', quantity: 2 }
    ],
    usedIn: [
      { recipe: 'Advanced ARC equipment', quantity: 1 }
    ],
    obtainedFrom: ['Powerful ARC units']
  }
];

// Helper function to get item by ID
export function getItemById(id: string): Item | undefined {
  return items.find(item => item.id === id);
}

// Helper function to get items by category
export function getItemsByCategory(category: Category): Item[] {
  return items.filter(item => item.category === category);
}

// Helper function to get items by rarity
export function getItemsByRarity(rarity: Rarity): Item[] {
  return items.filter(item => item.rarity === rarity);
}

// Helper function to get items by recommended action
export function getItemsByAction(action: Action): Item[] {
  return items.filter(item => item.recommendedAction === action);
}

// Get all categories
export function getAllCategories(): Category[] {
  return [...new Set(items.map(item => item.category))];
}

// Get recycling chain for an item
export function getRecyclingChain(itemId: string): { item: Item; depth: number }[] {
  const chain: { item: Item; depth: number }[] = [];
  const visited = new Set<string>();

  function traverse(id: string, depth: number) {
    if (visited.has(id)) return;
    visited.add(id);

    const item = getItemById(id);
    if (!item) return;

    chain.push({ item, depth });

    if (item.recyclesInto) {
      for (const output of item.recyclesInto) {
        traverse(output.itemId, depth + 1);
      }
    }
  }

  traverse(itemId, 0);
  return chain;
}
