// Тултипы для мечей
ItemTooltipEvent.on(event => {
    const item = event.itemStack;
    const tooltip = event.toolTip;

    if (item.id === 'kubejs:excalibur') {
        tooltip.add('');
        tooltip.add('§7ПКМ: §6Неуязвимость (3 сек)');
        tooltip.add('§7Перезарядка: 10 сек');
    }
    
    if (item.id === 'kubejs:emerald_sword') {
        let nbt = item.nbt;
        let kills = nbt.getInt('kill_count');
        let dmg = nbt.getInt('current_damage') || 7;
        tooltip.add('');
        tooltip.add(`§7Убийств: §f${kills}`);
        tooltip.add(`§7Урон: §a${dmg} (макс 15)`);
        if (kills >= 10) {
            tooltip.add('');
            tooltip.add('§6§l★ KILLSTREAK ACTIVE! ★');
        }
    }
    
    if (item.id === 'kubejs:dragon_katana') {
        tooltip.add('');
        tooltip.add('§7ПКМ: §5Телепорт на 10 блоков');
        tooltip.add('§7Перезарядка: 25 сек');
    }
});
