# Called when player kills another player with any sword
# Check if the killer has Emerald Sword in main hand

execute as @p if items entity @s weapon.mainhand minecraft:diamond_sword[minecraft:custom_data~{civilization:{id:"emerald_sword"}}] run function civilization:emerald_sword/upgrade_sword
