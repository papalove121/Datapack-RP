# Excalibur Cooldown Tick
scoreboard players remove @a[scores={civ.excal_cd=1..}] civ.excal_cd 1

# Show cooldown on actionbar for players with active cooldown
execute as @a[scores={civ.excal_cd=1..}] if items entity @s weapon.mainhand minecraft:carrot_on_a_stick[minecraft:custom_data~{civilization:{id:"excalibur_sword"}}] run function civilization:excalibur/cooldown_display
