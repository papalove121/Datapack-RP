scoreboard objectives add civ.excal_use minecraft.used:minecraft.carrot_on_a_stick
scoreboard objectives add civ.katana_cd dummy
execute as @a[scores={civ.excal_use=1..}] if items entity @s weapon.mainhand minecraft:carrot_on_a_stick[minecraft:custom_data~{civilization:{id:"dragon_katana"}}] run function civilization:dragon_katana/activate
scoreboard players set @a[scores={civ.excal_use=1..}] civ.excal_use 0
function civilization:dragon_katana/cooldown
