# Initialize Emerald Sword kill tracking advancement
# Grant the advancement to all players so they can receive kill events
advancement grant @a only civilization:emerald_kill

# Create necessary scoreboards
scoreboard objectives add civ.temp dummy
scoreboard objectives add civ.kills dummy
