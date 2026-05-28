# Display Excalibur Cooldown on Actionbar
# Calculate remaining seconds (cooldown ticks / 20)
scoreboard players operation @s civ.excal_sec = @s civ.excal_cd
scoreboard players operation @s civ.excal_sec /= #const_20

# Show cooldown message with remaining seconds
actionbar @s {"text":"Excalibur Cooldown: ","color":"gray","extra":[{"score":{"name":"@s","objective":"civ.excal_sec"},"color":"gold"},{"text":"s","color":"gray"}]}
