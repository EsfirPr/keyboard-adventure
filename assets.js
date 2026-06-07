const ASSETS = Object.freeze({
  // Replace image files in assets/images/ and update only this object.
  images: Object.freeze({
    aitigenik: "assets/images/aitigenik.png",
    aitigenikHappy: "assets/images/aitigenik-happy.png",
    aitigenikThinking: "assets/images/aitigenik-thinking.png",
    backgroundWinterMap: "assets/images/background-winter-map.png",
    certificateBg: "assets/images/certificate-bg.png",
    coin: "assets/images/coin.png",
    crystal: "assets/images/crystal.png",
    locationLetters: "assets/images/location-letters.png",
    locationNumbers: "assets/images/location-numbers.png",
    locationSpecial: "assets/images/location-special.png",
    locationWasd: "assets/images/location-wasd.png",
    snowCube: "assets/images/snow-cube.png",
    sticker: "assets/images/sticker.png",
    rewardSticker: "assets/images/rewards/sticker.png",
    rewardCoin: "assets/images/rewards/coin.png",
    rewardCrystal: "assets/images/rewards/crystal.png",
  }),

  // Replace sound files in assets/sounds/ and update only this object.
  sounds: Object.freeze({
    click: "assets/sounds/click.mp3",
    correct: "assets/sounds/correct.mp3",
    deletePop: "assets/sounds/delete-pop.mp3",
    finalFanfare: "assets/sounds/final-fanfare.mp3",
    keyPress: "assets/sounds/key-press.mp3",
    levelComplete: "assets/sounds/level-complete.mp3",
    magicSpace: "assets/sounds/magic-space.mp3",
    menuClose: "assets/sounds/menu-close.mp3",
    reward: "assets/sounds/reward.mp3",
    tryAgain: "assets/sounds/try-again.mp3",
  }),
});

const REWARDS = Object.freeze({
  sticker: Object.freeze({
    title: "Наклейка",
    label: "наклейку",
    image: "assets/images/rewards/sticker.png",
  }),
  coin: Object.freeze({
    title: "Монетка",
    label: "монетку",
    image: "assets/images/rewards/coin.png",
  }),
  crystal: Object.freeze({
    title: "Кристалл",
    label: "кристалл",
    image: "assets/images/rewards/crystal.png",
  }),
});

window.ASSETS = ASSETS;
window.REWARDS = REWARDS;
