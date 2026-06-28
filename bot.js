const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'localhost',       
  port: 51234,             // REMEMBER: Change this to your LAN port!
  username: 'CobbleBot',   
  auth: 'offline',
  version: false           
});

let isMining = false;
let warningGiven = false;

bot.on('spawn', async () => {
  bot.chat("CobbleBot online! Available commands: 'start', 'stop', 'drop'.");
});

// Listen for chat commands
bot.on('chat', async (username, message) => {
  if (username === bot.username) return;

  const msg = message.toLowerCase().trim();

  // START / RESUME
  if (msg === 'start' || msg === 'resume') {
    if (!isMining) {
      bot.chat("Starting the cobblestone generator mining!");
      isMining = true;
      startMining();
    } else {
      bot.chat("I am already mining!");
    }
  }

  // STOP
  if (msg === 'stop') {
    if (isMining) {
      bot.chat("Mining stopped by user command.");
      isMining = false;
      bot.stopDigging();
    } else {
      bot.chat("I am already standing still.");
    }
  }

  // DROP COBBLESTONE
  if (msg === 'drop') {
    bot.chat("Clearing my inventory...");
    
    const wasMining = isMining; 
    isMining = false;
    bot.stopDigging();

    // Wait a brief moment for the mining actions to halt cleanly
    await new Promise(resolve => setTimeout(resolve, 500));

    // Find all cobblestone items in the inventory
    const itemsToDrop = bot.inventory.items().filter(item => item.name === 'cobblestone');

    if (itemsToDrop.length === 0) {
      bot.chat("I don't have any cobblestone to drop!");
    } else {
      for (const item of itemsToDrop) {
        try {
          await bot.tossStack(item);
        } catch (err) {
          console.log("Failed to drop item:", err);
        }
      }
      bot.chat("All cobblestone has been dropped!");
    }

    // If the bot was mining before dropping, resume immediately
    if (wasMining) {
      bot.chat("Resuming cobblestone mining!");
      isMining = true;
      startMining();
    }
  }
});

// Function to check durability and equip the stone pickaxe
async function checkAndEquipPickaxe() {
  const pickaxe = bot.inventory.items().find(item => item.name === 'stone_pickaxe');

  if (!pickaxe) {
    if (isMining) {
      bot.chat("My pickaxes are depleted! Please drop more stone pickaxes.");
      isMining = false;
      bot.stopDigging();
    }
    return false;
  }

  const heldItem = bot.heldItem;
  if (!heldItem || heldItem.name !== 'stone_pickaxe') {
    await bot.equip(pickaxe, 'hand');
  }

  const maxDurability = 131;
  const currentUses = pickaxe.durabilityUsed; 
  const remainingDurability = maxDurability - currentUses;

  // Warning when pickaxe has 10 or fewer uses left
  if (remainingDurability <= 10 && !warningGiven) {
    bot.chat(`My current pickaxe is almost broken! (${remainingDurability} uses left)`);
    warningGiven = true;
  }

  return true;
}

async function startMining() {
  while (isMining) {
    const hasPickaxe = await checkAndEquipPickaxe();
    if (!hasPickaxe) break;

    const block = bot.blockAtCursor(4);

    if (block && block.name === 'cobblestone') {
      try {
        warningGiven = false; 
        await bot.dig(block);
      } catch (err) {
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    } else {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
}

bot.on('playerCollect', async (collector, itemEntity) => {
  if (collector.username === bot.username) {
    setTimeout(async () => {
      if (isMining) await checkAndEquipPickaxe();
    }, 200);
  }
});

bot.on('error', (err) => console.log('Error:', err));
bot.on('kicked', (reason) => console.log('Bot was kicked:', reason));