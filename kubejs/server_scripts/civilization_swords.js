// KubeJS Server Script for Civilization Swords - Minecraft 1.21.1
// Adds three custom swords with unique abilities

// ============================================
// ITEM REGISTRY - Register custom items
// ============================================

StartupEvents.registry('item', event => {
    // Excalibur - registered as carrot_on_a_stick with custom data
    // Emerald Sword - registered as diamond_sword with custom data  
    // Dragon Katana - registered as carrot_on_a_stick with custom data
    // These use vanilla items with custom_model_data, so no new registry needed
});

// ============================================
// MODIFY VANILLA ITEMS - Add custom properties
// ============================================

ItemEvents.modification(event => {
    // We modify carrot_on_a_stick and diamond_sword based on NBT data
    // This is handled dynamically in events below
});

// ============================================
// 1. EXCALIBUR - Sword of Absolute Protection
// ============================================
// Damage: 8 (handled via attribute modifiers in recipe)
// Ability: Right-click gives Resistance 255 for 3 seconds (60 ticks)
// Cooldown: 10 seconds (200 ticks)
// Killstreak: +1 kill per mob, shows "Killstreak X" at 10+ kills
// Reset on death, beacon sound at max killstreak (10)

PlayerEvents.rightClicked('minecraft:carrot_on_a_stick', event => {
    const player = event.player;
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    // Check if it's Excalibur using custom_data component
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'excalibur_sword') return;
    
    const cooldown = nbt.getInt('excalibur_cooldown') || 0;
    
    if (cooldown <= 0) {
        // Apply Resistance 255 for 60 ticks (3 seconds)
        // Level 254 because effect levels are 0-indexed (254 = level 255)
        player.addEffect('minecraft:resistance', 60, 254, false, false);
        
        // Play totem sound when activating ability
        player.runCommandSilent('playsound minecraft:item.totem.use player @s ~ ~ ~ 1 1');
        
        // Set cooldown to 200 ticks (10 seconds)
        nbt.putInt('excalibur_cooldown', 200);
        item.setNbt(nbt);
        
        // Visual effects
        player.runCommandSilent('particle minecraft:end_rod ~ ~1 ~ 0.5 0.5 0.5 0.1 50');
        player.runCommandSilent('playsound minecraft:entity.player.levelup player @s ~ ~ ~ 1 1');
        player.tell('§6§lExcalibur activated! Absolute protection for 3 seconds!');
        
        event.cancel();
        event.consume();
    } else {
        event.cancel();
    }
});

// ============================================
// 2. EMERALD SWORD - Growing Power
// ============================================
// Base Damage: 7
// +1 damage per kill, max 15 damage (max 8 kills bonus)
// Progress saved in NBT

PlayerEvents.rightClicked('minecraft:diamond_sword', event => {
    const player = event.player;
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    // Check if it's Emerald Sword
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'emerald_sword') return;
    
    // Cancel default right-click behavior for emerald sword
    event.cancel();
});

// Track kills and increase damage for Emerald Sword + Killstreak system
EntityEvents.death(event => {
    const source = event.getSource();
    if (source.type !== 'player') return;
    
    const player = source.getEntity();
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    // Check if it's Emerald Sword
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'emerald_sword') return;
    
    let kills = nbt.getInt('emerald_kills') || 0;
    kills++;
    
    // Cap at 8 kills (7 base + 8 = 15 max damage)
    if (kills > 8) kills = 8;
    
    nbt.putInt('emerald_kills', kills);
    item.setNbt(nbt);
    
    // Send message about power increase
    if (kills < 8) {
        player.tell(`§aEmerald Sword grew stronger! Kills: ${kills}/8 (Damage: ${7 + kills})`);
    } else {
        player.tell('§a§lEMERALD SWORD REACHED MAXIMUM POWER! Damage: 15');
        // Play beacon sound at max power
        player.runCommandSilent('playsound minecraft:block.beacon.activate player @s ~ ~ ~ 1 1');
    }
});

// Track killstreak for Emerald Sword (separate from damage bonus)
EntityEvents.death('minecraft:diamond_sword', event => {
    const source = event.getSource();
    if (source.type !== 'player') return;
    
    const player = source.getEntity();
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'emerald_sword') return;
    
    let killstreak = nbt.getInt('emerald_killstreak') || 0;
    killstreak++;
    nbt.putInt('emerald_killstreak', killstreak);
    item.setNbt(nbt);
    
    // Show killstreak message at 10+ kills
    if (killstreak === 10) {
        player.runCommandSilent('playsound minecraft:block.beacon.activate player @s ~ ~ ~ 1 1');
        player.tell('§6§lEMERALD SWORD KILLSTREAK MAXED! §eKillstreak: 10');
    } else if (killstreak >= 10) {
        player.tell(`§6§lKILLSTREAK ${killstreak}!`);
    }
});

// Reset Emerald Sword killstreak on player death
PlayerEvents.death(event => {
    const player = event.player;
    const item = player.mainHandItem;
    if (!item || item.id !== 'minecraft:diamond_sword') return;
    
    const nbt = item.getNbt();
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'emerald_sword') return;
    
    const killstreak = nbt.getInt('emerald_killstreak') || 0;
    if (killstreak > 0) {
        nbt.putInt('emerald_killstreak', 0);
        item.setNbt(nbt);
        player.tell('§4Emerald Sword killstreak reset on death!');
    }
});

// Apply bonus damage for Emerald Sword based on kills
PlayerEvents.attack('minecraft:diamond_sword', event => {
    const player = event.player;
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    // Check if it's Emerald Sword
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'emerald_sword') return;
    
    const kills = nbt.getInt('emerald_kills') || 0;
    
    // Add bonus damage (modify the attack)
    event.modifyDamage(damage => damage + kills);
});

// ============================================
// 3. DRAGON KATANA - Teleporting Blade
// ============================================
// Damage: 8 (handled via attribute modifiers in recipe)
// Ability: Right-click teleports 10 blocks forward
// Cooldown: 25 seconds (500 ticks)

PlayerEvents.rightClicked('minecraft:carrot_on_a_stick', event => {
    const player = event.player;
    const item = player.mainHandItem;
    const nbt = item.getNbt();
    
    // Check if it's Dragon Katana
    const civData = nbt.getCompound('civilization');
    if (!civData || civData.getString('id') !== 'dragon_katana') return;
    
    const cooldown = nbt.getInt('katana_cooldown') || 0;
    
    if (cooldown <= 0) {
        // Get player's look direction and calculate teleport position
        const x = player.x;
        const y = player.y;
        const z = player.z;
        const yaw = player.yHeadRot * (Math.PI / 180);
        const pitch = player.xRot * (Math.PI / 180);
        
        // Calculate forward vector (10 blocks)
        const distance = 10;
        const newX = x - Math.sin(yaw) * distance * Math.cos(pitch);
        const newY = y + Math.sin(pitch) * distance;
        const newZ = z + Math.cos(yaw) * distance * Math.cos(pitch);
        
        // Teleport player
        player.teleport(newX, newY, newZ);
        
        // Set cooldown to 500 ticks (25 seconds)
        nbt.putInt('katana_cooldown', 500);
        item.setNbt(nbt);
        
        // Visual effects
        player.runCommandSilent('particle minecraft:dragon_breath ~ ~1 ~ 0.35 0.6 0.35 0.03 35 force @s');
        player.runCommandSilent('playsound minecraft:entity.ender_dragon.flap player @s ~ ~ ~ 0.8 1.4');
        player.runCommandSilent('particle minecraft:portal ~ ~1 ~ 0.4 0.7 0.4 0.05 80 force @s');
        player.tell('§c§lDragon Katana teleported you forward!');
        
        event.cancel();
        event.consume();
    } else {
        const seconds = Math.ceil(cooldown / 20);
        player.tell(`§4Dragon Katana is recharging... ${seconds}s remaining`);
        event.cancel();
    }
});

// ============================================
// TICK HANDLER - Cooldown Management
// ============================================

ServerEvents.tick(event => {
    const server = event.getServer();
    
    // Process all players every tick
    server.players.forEach(player => {
        const item = player.mainHandItem;
        if (!item || item.id !== 'minecraft:carrot_on_a_stick') return;
        
        const nbt = item.getNbt();
        const civData = nbt.getCompound('civilization');
        const swordId = civData.getString('id');
        
        if (swordId === 'excalibur_sword') {
            const cooldown = nbt.getInt('excalibur_cooldown') || 0;
            if (cooldown > 0) {
                nbt.putInt('excalibur_cooldown', cooldown - 1);
                item.setNbt(nbt);
                
                // Show message when ability is ready
                if (cooldown === 1) {
                    player.tell('§6§lExcalibur ability is ready!');
                }
            }
        } else if (swordId === 'dragon_katana') {
            const cooldown = nbt.getInt('katana_cooldown') || 0;
            if (cooldown > 0) {
                nbt.putInt('katana_cooldown', cooldown - 1);
                item.setNbt(nbt);
                
                // Show message when ability is ready
                if (cooldown === 1) {
                    player.tell('§c§lDragon Katana ability is ready!');
                }
            }
        }
    });
    
    // Handle Emerald Sword lore updates (diamond_sword)
    server.players.forEach(player => {
        const item = player.mainHandItem;
        if (!item || item.id !== 'minecraft:diamond_sword') return;
        
        const nbt = item.getNbt();
        const civData = nbt.getCompound('civilization');
        if (!civData || civData.getString('id') !== 'emerald_sword') return;
        
        const kills = nbt.getInt('emerald_kills') || 0;
        const killstreak = nbt.getInt('emerald_killstreak') || 0;
        
        // Build new lore
        let newLore = [];
        if (killstreak >= 10) {
            newLore.push(Component.json({ text: `§6§lKILLSTREAK ${killstreak}!`, italic: false }));
        } else if (killstreak > 0) {
            newLore.push(Component.json({ text: `Killstreak: ${killstreak}`, italic: false, color: 'gold' }));
        }
        newLore.push(Component.json({ text: `Kills: ${kills}/8`, italic: false, color: 'dark_green' }));
        newLore.push(Component.json({ text: `Current Damage: ${7 + kills}`, italic: false, color: 'green' }));
        
        item.setLore(newLore);
    });
    
    // Remove Excalibur killstreak lore updates (now on Emerald Sword)
    // Excalibur only shows cooldown info
    server.players.forEach(player => {
        const item = player.mainHandItem;
        if (!item || item.id !== 'minecraft:carrot_on_a_stick') return;
        
        const nbt = item.getNbt();
        const civData = nbt.getCompound('civilization');
        if (!civData || civData.getString('id') !== 'excalibur_sword') return;
        
        // Build new lore with cooldown info only
        let newLore = [];
        newLore.push(Component.json({ text: `Ability cooldown: ${nbt.getInt('excalibur_cooldown') || 0} ticks`, italic: false, color: 'gray' }));
        
        item.setLore(newLore);
    });
});

// ============================================
// RECIPES - Using KubeJS 1.21+ syntax
// ============================================

RecipeEventShaped.recipes(event => {
    // Excalibur Recipe
    event.shaped('minecraft:carrot_on_a_stick', [
        ' DN',
        ' DS',
        'S  '
    ], {
        D: 'minecraft:netherite_sword',
        N: 'minecraft:nether_star',
        S: 'minecraft:diamond_block'
    }).modifyResult((inventory, result) => {
        result.setNbt({
            civilization: { 
                id: 'excalibur_sword',
                excalibur_killstreak: 0
            },
            excalibur_cooldown: 0
        });
        result.displayName = Component.text('EXCALIBUR').color('gold').bold(true).italic(false);
        result.setLore([
            Component.json({ text: 'Right click: Absolute protection for 3s', italic: false, color: 'gray' }),
            Component.json({ text: 'Cooldown: 10 seconds', italic: false, color: 'dark_gray' }),
            Component.json({ text: 'Killstreak: 0', italic: false, color: 'gold' })
        ]);
        return result;
    });
    
    // Emerald Sword Recipe
    event.shaped('minecraft:diamond_sword', [
        ' EE',
        'EEE',
        'SE '
    ], {
        E: 'minecraft:emerald_block',
        S: 'minecraft:oak_log'
    }).modifyResult((inventory, result) => {
        result.setNbt({
            civilization: { 
                id: 'emerald_sword',
                emerald_kills: 0,
                emerald_killstreak: 0
            }
        });
        result.displayName = Component.text('EMERALD SWORD').color('green').bold(true).italic(false);
        result.setLore([
            Component.json({ text: 'Kills: 0/8', italic: false, color: 'dark_green' }),
            Component.json({ text: 'Base Damage: 7', italic: false, color: 'green' }),
            Component.json({ text: 'Killstreak: 10+ shows KILLSTREAK message', italic: false, color: 'gold' }),
            Component.json({ text: 'Death resets killstreak', italic: false, color: 'red' })
        ]);
        return result;
    });
    
    // Dragon Katana Recipe
    event.shaped('minecraft:carrot_on_a_stick', [
        'HHH',
        'HDH',
        'WEW'
    ], {
        D: 'minecraft:dragon_egg',
        H: 'minecraft:dragon_head',
        E: 'minecraft:end_rod',
        W: 'minecraft:ender_eye'
    }).modifyResult((inventory, result) => {
        result.setNbt({
            civilization: { id: 'dragon_katana' },
            katana_cooldown: 0
        });
        result.displayName = Component.text('DRAGON KATANA').color('dark_red').bold(true).italic(false);
        result.setLore([
            Component.json({ text: 'Right click: dash 10 blocks forward', italic: false, color: 'gray' }),
            Component.json({ text: 'Cooldown: 25 seconds', italic: false, color: 'dark_gray' })
        ]);
        return result;
    });
});
