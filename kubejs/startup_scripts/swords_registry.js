// Регистрация предметов мечей
StartupEvents.registry('item', event => {
    // Экскалибур
    event.create('excalibur')
        .displayName('§6§lЭкскалибур')
        .maxStackSize(1)
        .rarity('epic')
        .texture('civilization:item/tools/excalibur_sword');

    // Изумрудный меч
    event.create('emerald_sword')
        .displayName('§a§lИзумрудный меч')
        .maxStackSize(1)
        .rarity('rare')
        .texture('civilization:item/tools/emerald_sword');

    // Драконья катана
    event.create('dragon_katana')
        .displayName('§5§lДраконья катана')
        .maxStackSize(1)
        .rarity('epic')
        .texture('civilization:item/tools/dragon_katana');
});
