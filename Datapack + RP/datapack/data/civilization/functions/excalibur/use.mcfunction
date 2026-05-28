# Excalibur Right Click Activation
# Check if player has Excalibur in main hand
execute if items entity @s weapon.mainhand minecraft:carrot_on_a_stick[minecraft:custom_data~{civilization:{id:"excalibur_sword"}}] unless score @s civ.excal_cd matches 1.. run function civilization:excalibur/activate
