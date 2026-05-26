// KubeJS startup script для регистрации самих предметов
// В 1.21.1 используем ItemEvents.registry

ItemEvents.registry(event => {
    // Экскалибур - легендарный меч с абсолютной защитой
    event.create('excalibur', 'sword')
        .displayName('§6Экскалибур')
        .maxDamage(2031)
        .glow(true);

    // Изумрудный меч - растущий урон за убийства
    event.create('emerald_sword', 'sword')
        .displayName('§aИзумрудный меч')
        .maxDamage(1561);

    // Драконья катана - телепортация при ПКМ
    event.create('dragon_katana', 'sword')
        .displayName('§5Драконья катана')
        .maxDamage(2031)
        .glow(true);
});
