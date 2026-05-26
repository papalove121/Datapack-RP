// KubeJS startup script for Minecraft 1.21.1
// Регистрация кастомных мечей с атрибутами через Data Components
// В 1.21.1 атрибуты задаются через addAttributeModifier

ItemEvents.modification(event => {
    // Экскалибур - легендарный меч с абсолютной защитой
    event.modify('kubejs:excalibur', item => {
        item.maxDamage = 2031; // прочность как у незеритового меча
        // Урон: 8 единиц, Скорость атаки: -2.4 (стандарт для меча)
        item.addAttributeModifier('minecraft:generic.attack_damage', '8', 'minecraft:base', 'add');
        item.addAttributeModifier('minecraft:generic.attack_speed', '-2.4', 'minecraft:base', 'add');
    });
    
    // Изумрудный меч - растущий урон (базовый 7, макс +8 = 15)
    event.modify('kubejs:emerald_sword', item => {
        item.maxDamage = 1561; // прочность как у алмазного меча
        // Базовый урон: 7 единиц (дополнительный урон добавляется через NBT в server_scripts)
        item.addAttributeModifier('minecraft:generic.attack_damage', '7', 'minecraft:base', 'add');
        item.addAttributeModifier('minecraft:generic.attack_speed', '-2.4', 'minecraft:base', 'add');
    });
    
    // Драконья катана - телепортация
    event.modify('kubejs:dragon_katana', item => {
        item.maxDamage = 2031; // прочность как у незеритового меча
        // Урон: 8 единиц, Скорость атаки: -2.4
        item.addAttributeModifier('minecraft:generic.attack_damage', '8', 'minecraft:base', 'add');
        item.addAttributeModifier('minecraft:generic.attack_speed', '-2.4', 'minecraft:base', 'add');
    });
});
