// Конфигурация мечей
const SWORDS = {
    excalibur: { 
        id: 'kubejs:excalibur', 
        damage: 8, 
        cooldown: 200, // 10 секунд (20 тиков * 10)
        abilityDuration: 60 // 3 секунды
    },
    emerald: { 
        id: 'kubejs:emerald_sword', 
        baseDamage: 7, 
        maxDamage: 15, 
        killstreakThreshold: 10 
    },
    dragon: { 
        id: 'kubejs:dragon_katana', 
        damage: 8, 
        cooldown: 500, // 25 секунд
        range: 10 
    }
};

// Модификация характеристик предметов
ItemEvents.modification(event => {
    // Экскалибур
    event.modify(SWORDS.excalibur.id, item => {
        item.setMaxDamage(2000);
        item.setAttributeModifier('minecraft:generic.attack_damage', 'minecraft:base_attack_damage', SWORDS.excalibur.damage, 'addition');
        item.setAttributeModifier('minecraft:generic.attack_speed', 'minecraft:base_attack_speed', -2.4, 'addition');
    });

    // Изумрудный меч
    event.modify(SWORDS.emerald.id, item => {
        item.setMaxDamage(2000);
        item.setAttributeModifier('minecraft:generic.attack_damage', 'minecraft:base_attack_damage', SWORDS.emerald.baseDamage, 'addition');
        item.setAttributeModifier('minecraft:generic.attack_speed', 'minecraft:base_attack_speed', -2.4, 'addition');
    });

    // Драконья катана
    event.modify(SWORDS.dragon.id, item => {
        item.setMaxDamage(2000);
        item.setAttributeModifier('minecraft:generic.attack_damage', 'minecraft:base_attack_damage', SWORDS.dragon.damage, 'addition');
        item.setAttributeModifier('minecraft:generic.attack_speed', 'minecraft:base_attack_speed', -2.4, 'addition');
    });
});

// Смерть игрока - сброс киллстрика для Изумрудного меча
PlayerEvents.death(event => {
    const player = event.player;
    const inventory = player.inventory;
    
    for (let i = 0; i < inventory.size(); i++) {
        const item = inventory.get(i);
        if (item.id === SWORDS.emerald.id) {
            let nbt = item.nbt;
            if (nbt.getInt('kill_count') > 0) {
                nbt.putInt('kill_count', 0);
                nbt.putInt('current_damage', SWORDS.emerald.baseDamage);
                player.tell('§cВы погибли! Счётчик убийств Изумрудного меча сброшен.');
                updateEmeraldLore(item);
            }
        }
    }
});

// Убийство моба - увеличение урона и киллстрик для Изумрудного меча
EntityEvents.death(event => {
    if (event.entity.type === 'minecraft:player' || !event.source.getEntity()) return;
    const attacker = event.source.getEntity();
    if (!attacker || !attacker.isPlayer()) return;
    const player = attacker;
    const mainHand = player.mainHandItem;

    if (mainHand.id === SWORDS.emerald.id) {
        let nbt = mainHand.nbt;
        let kills = nbt.getInt('kill_count') + 1;
        let currentDmg = nbt.getInt('current_damage') || SWORDS.emerald.baseDamage;

        if (currentDmg < SWORDS.emerald.maxDamage) {
            currentDmg++;
        }
        
        nbt.putInt('kill_count', kills);
        nbt.putInt('current_damage', currentDmg);

        // Проверка на максимальный урон и киллстрик
        if (kills >= SWORDS.emerald.killstreakThreshold && currentDmg >= SWORDS.emerald.maxDamage) {
            player.playSound('minecraft:block.beacon.activate', 1.0, 1.0);
            player.tell('§6§l★ KILLSTREAK MAX! ★ Урон максимален!');
        } else if (kills >= SWORDS.emerald.killstreakThreshold) {
            player.tell(`§e§lKILLSTREAK x${kills}!`);
        }
        
        updateEmeraldLore(mainHand);
    }
});

// Функция обновления лора Изумрудного меча
function updateEmeraldLore(item) {
    let nbt = item.nbt;
    let kills = nbt.getInt('kill_count');
    let dmg = nbt.getInt('current_damage') || SWORDS.emerald.baseDamage;
    let lore = [];
    lore.push(`§7Убийств: §f${kills}`);
    lore.push(`§7Текущий урон: §a${dmg}`);
    if (kills >= SWORDS.emerald.killstreakThreshold) {
        lore.push('');
        lore.push('§6§l★ KILLSTREAK ACTIVE! ★');
    }
    item.lore(lore);
}

// Обработка ПКМ для способностей
ItemRightClickEvent.on(event => {
    const player = event.player;
    const item = event.itemInHand;
    const level = player.level;
    
    if (level.clientSide) return;

    // Экскалибур - неуязвимость + звук тотема
    if (item.id === SWORDS.excalibur.id) {
        let nbt = item.nbt;
        let lastUse = nbt.getLong('last_ability_use') || 0;
        let now = level.time;
        
        if (now - lastUse >= SWORDS.excalibur.cooldown) {
            nbt.putLong('last_ability_use', now);
            player.addEffect({ 
                effect: 'minecraft:resistance', 
                duration: SWORDS.excalibur.abilityDuration, 
                amplifier: 254, // Resistance 255
                showParticles: true 
            });
            player.playSound('minecraft:item.totem.use', 1.0, 1.0);
            player.tell('§6§lЭКСКАЛИБУР: НЕУЯЗВИМОСТЬ АКТИВИРОВАНА!');
            event.swing();
        } else {
            let remaining = Math.ceil((SWORDS.excalibur.cooldown - (now - lastUse)) / 20);
            player.tell(`§cСпособность перезаряжается... (${remaining} сек)`);
        }
    }

    // Драконья катана - телепорт
    if (item.id === SWORDS.dragon.id) {
        let nbt = item.nbt;
        let lastUse = nbt.getLong('last_ability_use') || 0;
        let now = level.time;
        
        if (now - lastUse >= SWORDS.dragon.cooldown) {
            nbt.putLong('last_ability_use', now);
            
            const look = player.lookAngle;
            const targetX = player.x + look.x * SWORDS.dragon.range;
            const targetY = player.y + look.y * SWORDS.dragon.range + 1;
            const targetZ = player.z + look.z * SWORDS.dragon.range;
            
            player.teleportTo(targetX, targetY, targetZ);
            player.playSound('minecraft:entity.enderman.teleport', 1.0, 1.0);
            level.sendParticles('minecraft:dragon_breath', targetX, targetY, targetZ, 10, 0.5, 0.5, 0.5, 0.1);
            player.tell('§5§lДРАКОНЬЯ КАТАНА: РЫВОК!');
            event.swing();
        } else {
            let remaining = Math.ceil((SWORDS.dragon.cooldown - (now - lastUse)) / 20);
            player.tell(`§cСпособность перезаряжается... (${remaining} сек)`);
        }
    }
});
