scoreboard objectives add civ.katana_cd dummy
execute unless score @s civ.katana_cd matches 0.. run scoreboard players set @s civ.katana_cd 0
execute if score @s civ.katana_cd matches 1.. run title @s actionbar {"text":"Драконья катана восстанавливается","color":"dark_red"}
execute if score @s civ.katana_cd matches 1.. run return 0
execute at @s run particle minecraft:dragon_breath ~ ~1 ~ 0.35 0.6 0.35 0.03 35 force @s
execute at @s run playsound minecraft:entity.ender_dragon.flap player @s ~ ~ ~ 0.8 1.4
execute at @s run tp @s ^ ^ ^10
execute at @s run particle minecraft:portal ~ ~1 ~ 0.4 0.7 0.4 0.05 80 force @s
scoreboard players set @s civ.katana_cd 800
