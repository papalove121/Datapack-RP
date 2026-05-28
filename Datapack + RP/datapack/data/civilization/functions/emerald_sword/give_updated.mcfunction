# Give updated Emerald Sword with current kill count and sharpness
# Clear the old sword from mainhand
clear @s minecraft:diamond_sword[minecraft:custom_data~{civilization:{id:"emerald_sword"}}] 1

# Get kill count for lore display (stored in civ.kills_count)
# Calculate damage: base 7 + kills (max 15 total = 7 + 8 additional at max)
# Actually: damage = 7 + kills, max 15, so kills add up to +8 damage

# Create the new sword with updated stats
# Using item modify to add enchantments based on kill count
give @s diamond_sword[minecraft:item_name='{"text":"EMERALD SWORD","italic":false,"color":"green","bold":true}',minecraft:custom_data={civilization:{id:"emerald_sword",emerald_kills:0}},minecraft:custom_model_data=2,minecraft:lore=['{"text":"Kills: 0/15","italic":false,"color":"dark_green"}'],minecraft:enchantments={levels:{"minecraft:sharpness":1}}] 1

# Now update it with actual kill count using data modify
execute store result entity @s Items[0].tag.custom_data.civilization.emerald_kills int run scoreboard players get @s civ.kills_count

# Update lore to show kills
data modify entity @s Items[0].tag.lore set value ['{"text":"Kills: ","italic":false,"color":"dark_green","extra":[{"score":{"name":"@s","objective":"civ.kills_count"},"color":"green"},{"text":"/15","color":"dark_green"}]}']

# Update sharpness level based on kills (kills = sharpness level, max 15)
data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value {"minecraft:sharpness":1}
execute if score @s civ.kills_count matches 1 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 1
execute if score @s civ.kills_count matches 2 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 2
execute if score @s civ.kills_count matches 3 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 3
execute if score @s civ.kills_count matches 4 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 4
execute if score @s civ.kills_count matches 5 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 5
execute if score @s civ.kills_count matches 6 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 6
execute if score @s civ.kills_count matches 7 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 7
execute if score @s civ.kills_count matches 8 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 8
execute if score @s civ.kills_count matches 9 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 9
execute if score @s civ.kills_count matches 10 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 10
execute if score @s civ.kills_count matches 11 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 11
execute if score @s civ.kills_count matches 12 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 12
execute if score @s civ.kills_count matches 13 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 13
execute if score @s civ.kills_count matches 14 run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 14
execute if score @s civ.kills_count matches 15.. run data modify entity @s Items[0].tag.enchantments.levels.minecraft:sharpness set value 15

# Play upgrade sound and particles
playsound minecraft:entity.player.levelup player @s ~ ~ ~ 1 1
particle minecraft:totem_of_undying ~ ~1 ~ 0.3 0.3 0.3 0.05 30 force
actionbar @s {"text":"Emerald Sword Upgraded!","color":"green","bold":true}
