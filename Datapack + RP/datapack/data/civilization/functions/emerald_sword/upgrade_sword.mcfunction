# Upgrade Emerald Sword Sharpness based on player kills (max 15)

# Get current kills from NBT (default to 0 if not present)
execute store result score #temp_kills civ.temp run data get entity @p Items[0].tag.custom_data.civilization.emerald_kills 1
scoreboard players add #temp_kills civ.temp 0

# Add 1 kill
scoreboard players add #temp_kills civ.temp 1

# Cap at 15
execute if score #temp_kills civ.temp matches 16.. run scoreboard players set #temp_kills civ.temp 15

# Store the kill count for later use
scoreboard players operation #sword_kills civ.kills = #temp_kills civ.temp

# Clear old sword from mainhand slot
clear @p minecraft:diamond_sword[minecraft:custom_data~{civilization:{id:"emerald_sword"}}] 1

# Give new sword with base stats
give @p diamond_sword[minecraft:item_name='{"text":"EMERALD SWORD","italic":false,"color":"green","bold":true}',minecraft:custom_data={civilization:{id:"emerald_sword",emerald_kills:0}},minecraft:custom_model_data=2,minecraft:enchantments={levels:{"minecraft:sharpness":1}},minecraft:lore=['{"text":"Kills: 0/15","italic":false,"color":"dark_green"}']] 1

# Update kill count in NBT from scoreboard
data modify entity @p Items[0].tag.custom_data.civilization.emerald_kills set value #sword_kills civ.kills

# Update lore with current kills
data modify entity @p Items[0].tag.lore set value ['{"text":"Kills: ","italic":false,"color":"dark_green","extra":[{"score":{"name":"#sword_kills","objective":"civ.kills"},"color":"green"},{"text":"/15","color":"dark_green"}]}']

# Set sharpness level equal to kills (1-15)
data modify entity @p Items[0].tag.enchantments.levels.minecraft:sharpness set value #sword_kills civ.kills

# Play upgrade effects
playsound minecraft:entity.player.levelup player @p ~ ~ ~ 1 1
particle minecraft:totem_of_undying ~ ~1 ~ 0.3 0.3 0.3 0.05 30 force @p
actionbar @p {"text":"Emerald Sword Upgraded!","color":"green","bold":true}

# Revoke and re-grant advancement to reset trigger
advancement revoke @p only civilization:emerald_kill
schedule function civilization:emerald_sword/init 1t
