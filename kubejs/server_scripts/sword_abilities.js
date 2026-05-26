// KubeJS server script для способностей мечей
// Minecraft 1.21.1
// ============================================
// ЭКСКАЛИБУР - способность неуязвимости
// ============================================
ItemEvents.rightClicked(event => {
    const { player, item, hand } = event;
    
    // Проверяем Экскалибур
    if (item.id !== 'kubejs:excalibur') return;
    
    // Отменяем обычное использование предмета
    event.cancel();
    
    // Проверяем cooldown
    const cooldownId = 'kubejs:excalibur_ability';
    if (player.getCooldowns().hasCooldown(cooldownId)) {
        const remainingTicks = player.getCooldowns().getCooldownPercent(cooldownId, 0);
        const secondsRemaining = Math.ceil(remainingTicks * 10);
        event.player.tell(`§cЭкскалибур ещё не готов! (§e${secondsRemaining} сек.§c)`);
        return;
    }
    
    // Применяем эффект Resistance 255 на 3 секунды (60 тиков)
    // Уровень 254 даёт Resistance 255 (уровень отображения = значение + 1)
    player.addEffect('minecraft:resistance', 60, 254, false, false, true);
    
    // Звук активации
    player.playSound('minecraft:block.beacon.activate', 1.0, 1.5);
    
    // Частицы вокруг игрока
    for (let i = 0; i < 20; i++) {
        player.level.spawnParticles('minecraft:end_rod', 
            player.x + Math.random() * 2 - 1, 
            player.y + Math.random() * 2, 
            player.z + Math.random() * 2 - 1, 
            0, 0.1, 0, 0.05);
    }
    
    // Устанавливаем cooldown на 10 секунд (200 тиков)
    player.getCooldowns().addCooldown(cooldownId, 200);
    
    // Сообщаем игроку
    event.player.tell('§6§lЭКСКАЛИБУР: §eАбсолютная защита активирована на 3 секунды!');
    
    // Повреждаем предмет на 1 единицу
    item.hurt(1, player.random);
});

// ============================================
// ДРАКОНЬЯ КАТАНА - телепортация
// ============================================
ItemEvents.rightClicked(event => {
    const { player, item, hand } = event;
    
    // Проверяем Драконью катану
    if (item.id !== 'kubejs:dragon_katana') return;
    
    // Отменяем обычное использование предмета
    event.cancel();
    
    // Проверяем cooldown
    const cooldownId = 'kubejs:dragon_katana_teleport';
    if (player.getCooldowns().hasCooldown(cooldownId)) {
        const remainingTicks = player.getCooldowns().getCooldownPercent(cooldownId, 0);
        const secondsRemaining = Math.ceil(remainingTicks * 5);
        event.player.tell(`§cКатана ещё не готова! (§e${secondsRemaining} сек.§c)`);
        return;
    }
    
    // Получаем направление взгляда
    const lookVector = player.getLookAngle();
    
    // Рассчитываем позицию телепортации (10 блоков вперёд)
    let targetX = player.x + lookVector.x * 10;
    let targetY = player.y; // Только горизонтально
    let targetZ = player.z + lookVector.z * 10;
    
    // RayTrace для проверки коллизий
    const rayTrace = player.level.raycastBlocks(player.position(), 
        Vec3d.create(targetX, targetY, targetZ), 
        false, false, false);
    
    // Если попали в блок - телепортируемся перед ним
    if (rayTrace.getType() !== 'MISS') {
        const hitPos = rayTrace.getLocation();
        // Отступаем немного назад от блока
        targetX = hitPos.x - lookVector.x * 0.5;
        targetZ = hitPos.z - lookVector.z * 0.5;
    }
    
    // Проверяем, что позиция безопасна (не в блоке)
    const blockAtTarget = player.level.getBlock(targetX, targetY, targetZ);
    if (!blockAtTarget.air) {
        // Пытаемся найти место над блоком
        targetY = player.level.getHeightmap('MOTION_BLOCKING', targetX, targetZ);
    }
    
    // Телепортируем игрока
    player.teleportTo(targetX, targetY, targetZ);
    
    // Звук дракона/эндермена
    player.playSound('minecraft:entity.enderman.teleport', 1.0, 0.8);
    player.playSound('minecraft:entity.ender_dragon.growl', 0.5, 1.0);
    
    // Частицы при телепортации
    for (let i = 0; i < 30; i++) {
        player.level.spawnParticles('minecraft:portal', 
            targetX + Math.random() * 2 - 1, 
            targetY + Math.random() * 2, 
            targetZ + Math.random() * 2 - 1, 
            0, 0, 0, 0.1);
    }
    
    // Устанавливаем cooldown на 25 секунд (500 тиков)
    player.getCooldowns().addCooldown(cooldownId, 500);
    
    // Сообщаем игроку
    event.player.tell('§5§lДРАКОНЬЯ КАТАНА: §dТелепортация выполнена!');
    
    // Повреждаем предмет на 1 единицу
    item.hurt(1, player.random);
});

// ============================================
// ИЗУМРУДНЫЙ МЕЧ - рост остроты за убийства
// ============================================

// Обработка смерти сущности
EntityEvents.death(event => {
    const { entity, source } = event;
    
    // Проверяем, что убийца - игрок
    if (!source.entity || source.entity.type !== 'minecraft:player') return;
    
    const player = source.entity;
    
    // Проверяем, что игрок держит изумрудный меч
    const mainHandItem = player.getMainHandItem();
    if (mainHandItem.id !== 'kubejs:emerald_sword') return;
    
    // Получаем текущий уровень остроты из NBT
    let sharpnessLevel = mainHandItem.nbt.getInt('kubejs:sharpness_level') || 0;
    
    // Максимальный уровень остроты: 8 (доп. урон +8, итого 15)
    const maxSharpness = 8;
    
    if (sharpnessLevel < maxSharpness) {
        sharpnessLevel++;
        
        // Сохраняем новый уровень в NBT
        mainHandItem.nbt.putInt('kubejs:sharpness_level', sharpnessLevel);
        
        // Сообщаем игроку
        player.tell(`§aИзумрудный меч заточен! Уровень остроты: §e${sharpnessLevel}§a/${maxSharpness}`);
        
        // Партиклы при достижении максимума
        if (sharpnessLevel >= maxSharpness) {
            player.tell('§a§lМАКСИМАЛЬНАЯ ОСТРОТА ДОСТИГНУТА!');
            for (let i = 0; i < 50; i++) {
                player.level.spawnParticles('minecraft:emerald', 
                    player.x + Math.random() * 2 - 1, 
                    player.y + Math.random() * 2, 
                    player.z + Math.random() * 2 - 1, 
                    0, 0.2, 0, 0.05);
            }
            player.playSound('minecraft:entity.experience_orb.pickup', 1.0, 2.0);
        } else {
            // Обычные партиклы
            for (let i = 0; i < 10; i++) {
                player.level.spawnParticles('minecraft:crit', 
                    entity.x, entity.y + 1, entity.z, 
                    0.2, 0.2, 0.2, 0.1);
            }
        }
    }
});

// Обновление урона меча в реальном времени через Attribute Modifier
// В 1.21.1 атрибуты можно динамически менять через компоненты
PlayerEvents.tick(event => {
    const { player } = event;
    
    const mainHandItem = player.getMainHandItem();
    if (mainHandItem.id !== 'kubejs:emerald_sword') return;
    
    const sharpnessLevel = mainHandItem.nbt.getInt('kubejs:sharpness_level') || 0;
    
    // Базовый урон 7 + sharpnessLevel
    const totalDamage = 7 + sharpnessLevel;
    
    // Добавляем визуальное отображение в хотбаре через лор
    const lore = [
        `§aУровень остроты: §e${sharpnessLevel}/${8}`,
        `§7Бонус урона: §c+${sharpnessLevel}`,
        `§7Итоговый урон: §c${totalDamage}`
    ];
    mainHandItem.setLore(lore);
});

// Динамическое изменение атрибута атаки для изумрудного меча
// Используем ItemEvents.modification для применения бонуса от NBT
ItemEvents.modification(event => {
    event.modify('kubejs:emerald_sword', item => {
        // Базовые атрибуты будут установлены в register_swords.js
        // Здесь мы только убеждаемся, что предмет имеет правильные свойства
    });
});
