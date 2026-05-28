# Emerald Sword Kill Detection
# Check if player killed a player with Emerald Sword
execute as @a if items entity @s weapon.mainhand minecraft:diamond_sword[minecraft:custom_data~{civilization:{id:"emerald_sword"}}] at @s positioned ^ ^ ^1 if entity @e[type=minecraft:player,distance=..5] run function civilization:emerald_sword/check_kill
