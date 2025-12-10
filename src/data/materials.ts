export interface MaterialInfo {
  id: string;
  name: string;
  tier: 'Basic' | 'Refined' | 'Advanced' | 'ARC';
  description: string;
  primaryUses: string[];
  workshopUses: string[];
  bestSources: string[];
  farmingTips: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
}

export const materials: MaterialInfo[] = [
  // BASIC MATERIALS
  {
    id: 'metal-parts',
    name: 'Metal Parts',
    tier: 'Basic',
    description: 'The most essential crafting material in Arc Raiders. Used in nearly every recipe and upgrade.',
    primaryUses: [
      'Workshop upgrades (all stations)',
      'Armor crafting and repairs',
      'Weapon maintenance',
      'Converting to Mechanical Components via Refiner'
    ],
    workshopUses: [
      'Refiner upgrades',
      'Gunsmith upgrades',
      'Utility Station upgrades',
      'Medical Lab upgrades'
    ],
    bestSources: [
      'ARC Performance Steel (8 Metal Parts)',
      'Cooling Coil (8 Metal Parts)',
      'Broken Flashlight (6 Metal Parts)',
      'Toaster (6 Metal Parts)'
    ],
    farmingTips: 'Focus on industrial areas and ARC units. Always loot S-tier recyclables like ARC Performance Steel. The Refiner can convert 5 Metal Parts into 1 Mechanical Component.',
    priority: 'Critical'
  },
  {
    id: 'plastic-parts',
    name: 'Plastic Parts',
    tier: 'Basic',
    description: 'Lightweight material for equipment and containers.',
    primaryUses: [
      'Canister crafting',
      'Equipment repairs',
      'Lightweight gear'
    ],
    workshopUses: [
      'Various equipment crafting'
    ],
    bestSources: [
      'Cooling Fan (14 Plastic Parts)',
      'Portable TV (8 Plastic Parts)',
      'Alarm Clock (6 Plastic Parts)',
      'ARC Synthetic Resin (6 Plastic Parts)'
    ],
    farmingTips: 'Cooling Fans are the best source. Check electronics and residential areas.',
    priority: 'Medium'
  },
  {
    id: 'rubber-parts',
    name: 'Rubber Parts',
    tier: 'Basic',
    description: 'Flexible material for grips, seals, and insulation.',
    primaryUses: [
      'Grip modifications',
      'Insulated equipment',
      'Seals and gaskets'
    ],
    workshopUses: [
      'Grip attachments',
      'Insulated gear'
    ],
    bestSources: [
      'ARC Flex Rubber (6 Rubber Parts)',
      'Expired Respirator (4 Rubber Parts)',
      'Deflated Football (4 Rubber Parts)',
      'Wires (2 Rubber Parts each)'
    ],
    farmingTips: 'ARC units are good sources via ARC Flex Rubber. Also check sports areas for deflated footballs.',
    priority: 'Medium'
  },
  {
    id: 'fabric',
    name: 'Fabric',
    tier: 'Basic',
    description: 'Cloth material for armor padding and medical supplies.',
    primaryUses: [
      'Bandage crafting',
      'Armor padding',
      'Durable Cloth crafting'
    ],
    workshopUses: [
      'Medical Lab recipes',
      'Armor crafting'
    ],
    bestSources: [
      'ARC Thermo Lining (5 Fabric)',
      'Ruined clothing items',
      'Residential containers'
    ],
    farmingTips: 'ARC Thermo Lining from destroyed ARCs is the most efficient source.',
    priority: 'Medium'
  },
  {
    id: 'chemicals',
    name: 'Chemicals',
    tier: 'Basic',
    description: 'Compounds for medical and explosive crafting.',
    primaryUses: [
      'Medical supplies',
      'Explosives',
      'Antiseptic production'
    ],
    workshopUses: [
      'Medical Lab',
      'Explosive crafting'
    ],
    bestSources: [
      'ARC Coolant (5 Chemicals)',
      'Antiseptic recycling (3 Chemicals)',
      'Industrial containers'
    ],
    farmingTips: 'ARC Coolant from destroyed ARCs provides the best yield.',
    priority: 'Medium'
  },

  // REFINED MATERIALS
  {
    id: 'electrical-components',
    name: 'Electrical Components',
    tier: 'Refined',
    description: 'Processed electronic parts essential for equipment and augments.',
    primaryUses: [
      'Electronic equipment',
      'Augments Mk.1',
      'Advanced crafting base material'
    ],
    workshopUses: [
      'Multiple workbench upgrades',
      'Utility Station'
    ],
    bestSources: [
      'Industrial Charger (2 Electrical Components)',
      'Portable TV (1 Electrical Component)',
      'Radio (1 Electrical Component)',
      'Motor (1 Electrical Component)'
    ],
    farmingTips: 'Industrial areas have the best spawns. Motors are reliable sources.',
    priority: 'High'
  },
  {
    id: 'mechanical-components',
    name: 'Mechanical Components',
    tier: 'Refined',
    description: 'Processed mechanical parts for weapons and armor.',
    primaryUses: [
      'Weapon crafting',
      'Armor repairs',
      'Advanced Mechanical Components base'
    ],
    workshopUses: [
      'Gunsmith upgrades',
      'Weapon crafting'
    ],
    bestSources: [
      'Refiner conversion (5 Metal Parts = 1)',
      'Motor (1 Mechanical Component)',
      'Exodus Modules (1 Mechanical Component)'
    ],
    farmingTips: 'Upgrade your Refiner ASAP to convert Metal Parts. This is the most reliable source.',
    priority: 'High'
  },
  {
    id: 'durable-cloth',
    name: 'Durable Cloth',
    tier: 'Refined',
    description: 'Reinforced fabric for protective gear and medical supplies.',
    primaryUses: [
      'Sterilized Bandage',
      'Armor crafting',
      'Protective gear'
    ],
    workshopUses: [
      'Medical Lab',
      'Armor Station'
    ],
    bestSources: [
      'Crafting from Fabric',
      'Rare container spawns'
    ],
    farmingTips: 'Usually crafted from basic Fabric. Check medical areas for direct spawns.',
    priority: 'Medium'
  },
  {
    id: 'processor',
    name: 'Processor',
    tier: 'Refined',
    description: 'Computing chips for electronic devices and augments.',
    primaryUses: [
      'Augments Mk.2-3',
      'Advanced electronics',
      'High-tech equipment'
    ],
    workshopUses: [
      'Advanced augment crafting'
    ],
    bestSources: [
      'Broken Guidance System (4 Processors)',
      'Alarm Clock (1 Processor)',
      'Electronics recycling'
    ],
    farmingTips: 'Broken Guidance Systems from ARCs give 4 at once! Alarm Clocks are common alternatives.',
    priority: 'High'
  },

  // ADVANCED MATERIALS
  {
    id: 'advanced-electrical-components',
    name: 'Advanced Electrical Components',
    tier: 'Advanced',
    description: 'High-grade electronics for top-tier equipment and augments.',
    primaryUses: [
      'Augments Mk.2-3',
      'Advanced equipment',
      'High-tier crafting'
    ],
    workshopUses: [
      'High-tier workbench upgrades',
      'Advanced crafting'
    ],
    bestSources: [
      'Rare containers',
      'Quest rewards',
      'Recycling advanced items'
    ],
    farmingTips: 'Check high-tier loot zones. Required for Raider Hatch Key quest.',
    priority: 'High'
  },
  {
    id: 'advanced-mechanical-components',
    name: 'Advanced Mechanical Components',
    tier: 'Advanced',
    description: 'Precision parts for advanced weapons and equipment.',
    primaryUses: [
      'Advanced weapons',
      'High-tier armor',
      'Epic/Legendary crafting'
    ],
    workshopUses: [
      'Gunsmith Level 3',
      'Advanced weapon crafting'
    ],
    bestSources: [
      'Bastion Cell (1 Advanced Mechanical Component)',
      'Rare containers',
      'High-tier ARC drops'
    ],
    farmingTips: 'Bastion ARCs are your primary target. Only recycle extra Bastion Cells after you have 6.',
    priority: 'High'
  },
  {
    id: 'power-rod',
    name: 'Power Rod',
    tier: 'Advanced',
    description: 'High-capacity power conductor for shields and advanced ARC tech.',
    primaryUses: [
      'Shield crafting',
      'Advanced ARC technology',
      'Energy weapons'
    ],
    workshopUses: [
      'Shield Station'
    ],
    bestSources: [
      'Queen Reactor recycling',
      'Matriarch Reactor recycling',
      'Rare containers'
    ],
    farmingTips: 'Only comes from the rarest sources. Queen and Matriarch Reactors are the main source.',
    priority: 'High'
  },

  // ARC MATERIALS
  {
    id: 'arc-alloy',
    name: 'ARC Alloy',
    tier: 'ARC',
    description: 'Advanced metallic alloy from ARC technology for high-tier crafting.',
    primaryUses: [
      'Shield crafting',
      'Advanced armor',
      'ARC-tech equipment'
    ],
    workshopUses: [
      'Shield Station upgrades'
    ],
    bestSources: [
      'ARC Circuitry recycling (2 ARC Alloy)',
      'Destroyed ARC units',
      'ARC containers'
    ],
    farmingTips: 'Farm ARC enemies consistently. ARC Circuitry can be recycled if you have excess.',
    priority: 'High'
  },
  {
    id: 'arc-circuitry',
    name: 'ARC Circuitry',
    tier: 'ARC',
    description: 'Complex circuitry from ARC units for shields and advanced equipment.',
    primaryUses: [
      'Shield crafting',
      'Advanced electronics',
      'Can recycle to ARC Alloy'
    ],
    workshopUses: [
      'Shield Station upgrades'
    ],
    bestSources: [
      'Destroyed ARC units',
      'Rare containers',
      'ARC-specific locations'
    ],
    farmingTips: 'Keep for shield crafting unless you have excess. Recycles into 2 ARC Alloy.',
    priority: 'High'
  },
  {
    id: 'arc-motion-core',
    name: 'ARC Motion Core',
    tier: 'ARC',
    description: 'Advanced propulsion component from ARC units.',
    primaryUses: [
      'Advanced equipment',
      'High-tier augments',
      'ARC-tech crafting'
    ],
    workshopUses: [
      'Advanced crafting recipes'
    ],
    bestSources: [
      'Bastion Cell recycling (2 ARC Motion Cores)',
      'Rare ARC drops'
    ],
    farmingTips: 'Bastion Cells are the primary source. Only recycle after you have 6 for upgrades.',
    priority: 'Medium'
  },
  {
    id: 'arc-powercell',
    name: 'ARC Powercell',
    tier: 'ARC',
    description: 'Power source from ARC units. Essential for ARC-tech crafting.',
    primaryUses: [
      'Shield Recharger',
      'ARC equipment',
      'Power-based crafting'
    ],
    workshopUses: [
      'Shield crafting',
      'ARC equipment'
    ],
    bestSources: [
      'All destroyed ARC units',
      'ARC containers',
      'Advanced ARC Powercell recycling (2 each)'
    ],
    farmingTips: 'Common drop from all ARC units. Keep a good stock for shield crafting.',
    priority: 'Medium'
  }
];

// Workshop information
export interface Workshop {
  id: string;
  name: string;
  description: string;
  levels: WorkshopLevel[];
}

export interface WorkshopLevel {
  level: number;
  unlocks: string[];
  requirements: { itemId: string; itemName: string; quantity: number }[];
}

export const workshops: Workshop[] = [
  {
    id: 'refiner',
    name: 'Refiner',
    description: 'Converts basic materials into refined components. Essential for material management.',
    levels: [
      {
        level: 1,
        unlocks: ['Basic recycling'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Convert 5 Metal Parts → 1 Mechanical Component', 'Advanced recycling'],
        requirements: [
          { itemId: 'toaster', itemName: 'Toaster', quantity: 3 },
          { itemId: 'metal-parts', itemName: 'Metal Parts', quantity: 50 }
        ]
      },
      {
        level: 3,
        unlocks: ['Efficient conversions', 'Rare material processing'],
        requirements: [
          { itemId: 'mechanical-components', itemName: 'Mechanical Components', quantity: 10 },
          { itemId: 'electrical-components', itemName: 'Electrical Components', quantity: 8 }
        ]
      }
    ]
  },
  {
    id: 'gunsmith',
    name: 'Gunsmith',
    description: 'Crafts and upgrades weapons. Higher levels unlock better weapon tiers.',
    levels: [
      {
        level: 1,
        unlocks: ['Common weapon crafting', 'Basic repairs'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Uncommon weapons', 'Weapon modifications'],
        requirements: [
          { itemId: 'simple-gun-parts', itemName: 'Simple Gun Parts', quantity: 15 },
          { itemId: 'mechanical-components', itemName: 'Mechanical Components', quantity: 8 },
          { itemId: 'damaged-heat-sink', itemName: 'Damaged Heat Sink', quantity: 3 }
        ]
      },
      {
        level: 3,
        unlocks: ['Rare/Epic weapons', 'Advanced modifications'],
        requirements: [
          { itemId: 'advanced-mechanical-components', itemName: 'Advanced Mechanical Components', quantity: 5 },
          { itemId: 'complex-gun-parts', itemName: 'Complex Gun Parts', quantity: 8 }
        ]
      }
    ]
  },
  {
    id: 'utility-station',
    name: 'Utility Station',
    description: 'Crafts utility items like grenades, mines, and tactical equipment.',
    levels: [
      {
        level: 1,
        unlocks: ['Basic grenades', 'Light sticks'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Advanced grenades', 'Mines', 'Tactical equipment'],
        requirements: [
          { itemId: 'fried-motherboard', itemName: 'Fried Motherboard', quantity: 4 },
          { itemId: 'burned-arc-circuitry', itemName: 'Burned ARC Circuitry', quantity: 3 },
          { itemId: 'electrical-components', itemName: 'Electrical Components', quantity: 10 }
        ]
      },
      {
        level: 3,
        unlocks: ['Epic utilities', 'Advanced mines'],
        requirements: [
          { itemId: 'rusted-medical-kit', itemName: 'Rusted Shut Medical Kit', quantity: 3 },
          { itemId: 'advanced-electrical-components', itemName: 'Advanced Electrical Components', quantity: 4 }
        ]
      }
    ]
  },
  {
    id: 'medical-lab',
    name: 'Medical Lab',
    description: 'Crafts healing items and medical supplies.',
    levels: [
      {
        level: 1,
        unlocks: ['Bandages', 'Basic healing'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Herbal Bandage', 'Vita Shot', 'Adrenaline Shot'],
        requirements: [
          { itemId: 'antiseptic', itemName: 'Antiseptic', quantity: 5 },
          { itemId: 'great-mullein', itemName: 'Great Mullein', quantity: 8 },
          { itemId: 'chemicals', itemName: 'Chemicals', quantity: 20 }
        ]
      },
      {
        level: 3,
        unlocks: ['Sterilized Bandage', 'Defibrillator', 'Advanced meds'],
        requirements: [
          { itemId: 'syringe', itemName: 'Syringe', quantity: 3 },
          { itemId: 'durable-cloth', itemName: 'Durable Cloth', quantity: 6 }
        ]
      }
    ]
  },
  {
    id: 'shield-station',
    name: 'Shield Station',
    description: 'Crafts shields and shield-related equipment.',
    levels: [
      {
        level: 1,
        unlocks: ['Light Shield', 'Shield Recharger'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Medium Shield'],
        requirements: [
          { itemId: 'arc-alloy', itemName: 'ARC Alloy', quantity: 8 },
          { itemId: 'arc-circuitry', itemName: 'ARC Circuitry', quantity: 4 },
          { itemId: 'battery', itemName: 'Battery', quantity: 10 }
        ]
      },
      {
        level: 3,
        unlocks: ['Heavy Shield'],
        requirements: [
          { itemId: 'power-rod', itemName: 'Power Rod', quantity: 3 },
          { itemId: 'arc-circuitry', itemName: 'ARC Circuitry', quantity: 6 }
        ]
      }
    ]
  },
  {
    id: 'augment-station',
    name: 'Augment Station',
    description: 'Crafts augments that provide passive bonuses.',
    levels: [
      {
        level: 1,
        unlocks: ['Augments Mk.1'],
        requirements: []
      },
      {
        level: 2,
        unlocks: ['Augments Mk.2'],
        requirements: [
          { itemId: 'processor', itemName: 'Processor', quantity: 6 },
          { itemId: 'magnet', itemName: 'Magnet', quantity: 8 },
          { itemId: 'advanced-electrical-components', itemName: 'Advanced Electrical Components', quantity: 4 }
        ]
      },
      {
        level: 3,
        unlocks: ['Augments Mk.3'],
        requirements: [
          { itemId: 'advanced-electrical-components', itemName: 'Advanced Electrical Components', quantity: 8 },
          { itemId: 'processor', itemName: 'Processor', quantity: 10 }
        ]
      }
    ]
  }
];

// ARC Enemy types and their drops
export interface ARCEnemy {
  id: string;
  name: string;
  threat: 'Low' | 'Medium' | 'High' | 'Boss';
  description: string;
  guaranteedDrops: string[];
  possibleDrops: string[];
  farmingTips: string;
}

export const arcEnemies: ARCEnemy[] = [
  {
    id: 'wasp',
    name: 'Wasp',
    threat: 'Low',
    description: 'Small flying drone. Easy to take down.',
    guaranteedDrops: ['Wasp Driver'],
    possibleDrops: ['ARC Powercell', 'ARC recyclables'],
    farmingTips: 'Common and easy. Good for early game ARC materials.'
  },
  {
    id: 'hornet',
    name: 'Hornet',
    threat: 'Low',
    description: 'Upgraded Wasp variant. Slightly tougher.',
    guaranteedDrops: ['Hornet Driver'],
    possibleDrops: ['ARC Powercell', 'ARC recyclables'],
    farmingTips: 'Similar to Wasps but with better drops.'
  },
  {
    id: 'spotter',
    name: 'Spotter',
    threat: 'Low',
    description: 'Surveillance drone. Will alert other ARCs.',
    guaranteedDrops: ['Spotter Relay'],
    possibleDrops: ['ARC Powercell'],
    farmingTips: 'Take down quickly before it calls reinforcements.'
  },
  {
    id: 'snitch',
    name: 'Snitch',
    threat: 'Medium',
    description: 'Advanced surveillance unit.',
    guaranteedDrops: ['Snitch Scanner'],
    possibleDrops: ['ARC Circuitry', 'ARC Powercell'],
    farmingTips: 'Higher detection range. Prioritize in stealth runs.'
  },
  {
    id: 'surveyor',
    name: 'Surveyor',
    threat: 'Medium',
    description: 'Ground-based ARC unit with ranged attacks.',
    guaranteedDrops: ['Surveyor Vault'],
    possibleDrops: ['ARC Alloy', 'ARC recyclables'],
    farmingTips: 'You need 6 Surveyor Vaults for workshop upgrades!'
  },
  {
    id: 'leaper',
    name: 'Leaper',
    threat: 'Medium',
    description: 'Agile ARC that jumps and ambushes.',
    guaranteedDrops: ['Leaper Pulse Unit'],
    possibleDrops: ['ARC Motion Core', 'ARC recyclables'],
    farmingTips: 'You need 8 Leaper Pulse Units! Hunt them actively.'
  },
  {
    id: 'rocketeer',
    name: 'Rocketeer',
    threat: 'High',
    description: 'Heavy ARC with explosive attacks.',
    guaranteedDrops: ['Rocketeer Driver'],
    possibleDrops: ['Advanced ARC Powercell', 'ARC Circuitry'],
    farmingTips: 'Dangerous but valuable. Use cover against rockets.'
  },
  {
    id: 'bastion',
    name: 'Bastion',
    threat: 'High',
    description: 'Heavily armored ARC. Tank-like.',
    guaranteedDrops: ['Bastion Cell'],
    possibleDrops: ['Advanced Mechanical Components', 'ARC Motion Core'],
    farmingTips: 'You need 6 Bastion Cells! Aim for weak points.'
  },
  {
    id: 'bombardier',
    name: 'Bombardier',
    threat: 'High',
    description: 'Artillery ARC with area attacks.',
    guaranteedDrops: ['Bombardier Cell'],
    possibleDrops: ['Explosive materials', 'ARC Circuitry'],
    farmingTips: 'You need 6 Bombardier Cells! Keep moving to avoid strikes.'
  },
  {
    id: 'matriarch',
    name: 'Matriarch',
    threat: 'Boss',
    description: 'Mini-boss ARC. Extremely dangerous.',
    guaranteedDrops: ['Matriarch Reactor'],
    possibleDrops: ['Power Rod', 'Magnetic Accelerator', 'Legendary materials'],
    farmingTips: 'Bring a full squad. Reactor is extremely valuable.'
  },
  {
    id: 'queen',
    name: 'Queen',
    threat: 'Boss',
    description: 'The ultimate ARC boss. The hardest enemy in the game.',
    guaranteedDrops: ['Queen Reactor'],
    possibleDrops: ['Power Rod', 'Magnetic Accelerator', 'Legendary materials'],
    farmingTips: 'Rarest item in the game! Used for legendary weapons. Full squad required.'
  }
];

// Helper functions
export function getMaterialById(id: string): MaterialInfo | undefined {
  return materials.find(m => m.id === id);
}

export function getMaterialsByTier(tier: MaterialInfo['tier']): MaterialInfo[] {
  return materials.filter(m => m.tier === tier);
}

export function getMaterialsByPriority(priority: MaterialInfo['priority']): MaterialInfo[] {
  return materials.filter(m => m.priority === priority);
}

export function getWorkshopById(id: string): Workshop | undefined {
  return workshops.find(w => w.id === id);
}

export function getARCEnemyById(id: string): ARCEnemy | undefined {
  return arcEnemies.find(e => e.id === id);
}

export function getARCEnemiesByThreat(threat: ARCEnemy['threat']): ARCEnemy[] {
  return arcEnemies.filter(e => e.threat === threat);
}
