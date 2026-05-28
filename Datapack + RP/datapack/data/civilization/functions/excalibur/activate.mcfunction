# Activate Excalibur Immortality Ability
# Give Resistance V, Absorption IV, and Fire Resistance for 5 seconds (100 ticks)
effect give @s minecraft:resistance 5 255 true
effect give @s minecraft:absorption 5 3 true
effect give @s minecraft:fire_resistance 5 0 true

# Play sound and particles
playsound minecraft:entity.player.levelup player @s ~ ~ ~ 1 1
particle minecraft:totem_of_undying ~ ~1 ~ 0.5 0.5 0.5 0.1 50 force @s

# Set cooldown to 20 seconds (400 ticks)
scoreboard players set @s civ.excal_cd 400

# Send actionbar message
actionbar @s {"text":"Excalibur Activated! Immortal for 5 seconds","color":"gold","bold":true}
