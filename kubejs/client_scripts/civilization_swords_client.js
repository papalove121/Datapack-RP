// KubeJS Client Script for Civilization Swords - Minecraft 1.21.1
// Handles custom models and textures for the swords

ClientEvents.init(event => {
    // Register custom models for items using CustomModelData
    // The models are already in the resource pack at:
    // assets/civilization/models/item/excalibur_sword.json
    // assets/civilization/models/item/emerald_sword.json
    // assets/civilization/models/item/dragon_katana.json
    
    console.log('Civilization Swords client scripts loaded!');
});

// Add tooltips for the custom swords
ItemEvents.tooltip(event => {
    // Excalibur tooltip
    event.add('minecraft:carrot_on_a_stick', [
        { text: '§6§lEXCALIBUR', italic: false },
        { text: '§7The legendary sword of protection', italic: false, color: 'gray' },
        { text: '', italic: false },
        { text: '§fDamage: §c8', italic: false },
        { text: '§fAbility: §bRight-click for absolute protection', italic: false },
        { text: '§7(Resistance 255 for 3 seconds)', italic: true, color: 'dark_gray' },
        { text: '§fCooldown: §e10 seconds', italic: false },
        { text: '', italic: false },
        { text: '§6§l⚔ KILLSTREAK SYSTEM', italic: false },
        { text: '§7Get 10+ kills to unlock Killstreak!', italic: false, color: 'gray' },
        { text: '§7Killstreak resets on death', italic: true, color: 'dark_gray' },
        { text: '§7Beacon sound at max killstreak!', italic: true, color: 'dark_gray' }
    ], item => {
        const nbt = item.getNbt();
        return nbt.getCompound('civilization').getString('id') === 'excalibur_sword';
    });
    
    // Emerald Sword tooltip
    event.add('minecraft:diamond_sword', [
        { text: '§a§lEMERALD SWORD', italic: false },
        { text: '§7A blade that grows with each kill', italic: false, color: 'gray' },
        { text: '', italic: false },
        { text: '§fBase Damage: §c7', italic: false },
        { text: '§fBonus Damage: §c+1 per kill (max +8)', italic: false },
        { text: '§fMax Damage: §c15', italic: false }
    ], item => {
        const nbt = item.getNbt();
        return nbt.getCompound('civilization').getString('id') === 'emerald_sword';
    });
    
    // Dragon Katana tooltip
    event.add('minecraft:carrot_on_a_stick', [
        { text: '§c§lDRAGON KATANA', italic: false },
        { text: '§7Forged from dragon essence', italic: false, color: 'gray' },
        { text: '', italic: false },
        { text: '§fDamage: §c8', italic: false },
        { text: '§fAbility: §bRight-click to teleport 10 blocks forward', italic: false },
        { text: '§fCooldown: §e25 seconds', italic: false }
    ], item => {
        const nbt = item.getNbt();
        return nbt.getCompound('civilization').getString('id') === 'dragon_katana';
    });
});
