# Initialize scoreboards
scoreboard objectives add civ.excal_use minecraft.used:minecraft.carrot_on_a_stick
scoreboard objectives add civ.excal_cd dummy
scoreboard objectives add civ.katana_cd dummy
scoreboard objectives add civ.emerald_kills dummy
scoreboard objectives add civ.kills_count dummy
scoreboard objectives add civ.kills_current dummy
scoreboard objectives add civ.kills_new dummy
scoreboard objectives add civ.sharpness dummy
scoreboard objectives add civ.excal_sec dummy

# Excalibur ability check (right click detection via stat increase)
execute as @a[scores={civ.excal_use=1..}] if items entity @s weapon.mainhand minecraft:carrot_on_a_stick[minecraft:custom_data~{civilization:{id:"excalibur_sword"}}] run function civilization:excalibur/use
scoreboard players set @a[scores={civ.excal_use=1..}] civ.excal_use 0

# Excalibur cooldown tick
function civilization:excalibur/cooldown

# Dragon Katana cooldown
function civilization:dragon_katana/cooldown
