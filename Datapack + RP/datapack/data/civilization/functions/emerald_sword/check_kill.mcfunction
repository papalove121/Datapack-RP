# Check if a player was recently killed by this player with Emerald Sword
# This is called when player with Emerald Sword is near another player

# Detect if there's a dead player body nearby (use death message or area effect)
# For simplicity, we'll check for player entities in very close range that might have just died
# A better approach: use advancements or damage events

# Alternative: Use scoreboard to track when player damages another player
# For now, we'll trigger on proximity after potential kill

# Try to detect recent player death using area effect cloud or similar
# Simplest method: check if any player died within 3 blocks in last tick
# Since we can't directly detect kills, we use a trigger-based system

# Set a temporary score to indicate potential kill detected
scoreboard players set @s civ.emerald_potential_kill 1

# In actual implementation, you would need:
# 1. An advancement trigger for player_kills_player
# 2. Or a damage event system
# For datapack-only solution, we rely on manual activation or area detection

# Execute upgrade if kill confirmed (this is a simplified version)
execute if score @s civ.emerald_potential_kill matches 1 run function civilization:emerald_sword/upgrade_sword

# Reset potential kill flag
scoreboard players set @s civ.emerald_potential_kill 0
