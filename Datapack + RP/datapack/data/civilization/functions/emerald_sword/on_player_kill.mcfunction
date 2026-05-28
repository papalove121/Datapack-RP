# Increment Emerald Sword Kill Count (max 15)
# Get current kills from NBT and increment
scoreboard players add @s civ.emerald_kills_temp 1

# Store current kills in scoreboard for comparison
execute store result score @s civ.kills_current run data get entity @s Items[0].tag.custom_data.civilization.emerald_kills

# Add 1 to the kills
scoreboard players operation @s civ.kills_new = @s civ.kills_current
scoreboard players add @s civ.kills_new 1

# Check if kills < 15
execute if score @s civ.kills_new matches ..14 run function civilization:emerald_sword/upgrade_sword
