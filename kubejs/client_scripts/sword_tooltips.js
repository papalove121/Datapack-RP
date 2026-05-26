// KubeJS client script для отображения тултипов мечей
// Minecraft 1.21.1

ItemEvents.tooltip(event => {
    const { item, tooltip } = event;
    
    // Экскалибур - описание способности
    if (item.id === 'kubejs:excalibur') {
        tooltip.add('§6§lСпособность: §eАбсолютная защита');
        tooltip.add('§7ПКМ: Даёт §fResistance 255 §7на 3 секунды');
        tooltip.add('§7Перезарядка: §c10 секунд');
        tooltip.add(' ');
    }
    
    // Изумрудный меч - описание роста остроты
    if (item.id === 'kubejs:emerald_sword') {
        tooltip.add('§a§lСпособность: §eРастущая острота');
        tooltip.add('§7За каждое убийство: §a+1 урон');
        tooltip.add('§7Максимальный бонус: §a+8 урона');
        tooltip.add('§7Прогресс сохраняется в NBT предмета');
        tooltip.add(' ');
    }
    
    // Драконья катана - описание телепортации
    if (item.id === 'kubejs:dragon_katana') {
        tooltip.add('§5§lСпособность: §eТелепортация дракона');
        tooltip.add('§7ПКМ: Телепорт на §d10 блоков §7вперёд');
        tooltip.add('§7Перезарядка: §c25 секунд');
        tooltip.add('§7Игнорирует препятствия (телепортирует перед стеной)');
        tooltip.add(' ');
    }
});
