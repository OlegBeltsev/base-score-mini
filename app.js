import { MiniAppSDK } from '@farcaster/miniapp-sdk';

const sdk = new MiniAppSDK();
await sdk.actions.ready(); // Вызываем ready() — убирает сплеш

const connectBtn = document.getElementById('connect');
const scoreDiv = document.getElementById('score');

connectBtn.addEventListener('click', async () => {
  const user = await sdk.actions.getUser();
  if (user) {
    // Получаем Base-адрес
    const baseAddress = user.wallet.address; // Из SDK, chainId 8453
    // Считаем скор (твоя логика)
    const score = await calculateScore(baseAddress);
    scoreDiv.innerHTML = `Твой скор: ${score} баллов`;
  } else {
    await sdk.actions.connectWallet({ chainId: 8453 }); // Base chain
  }
});

async function calculateScore(address) {
  // Твоя логика viem (упрощённо)
  // Замени на полный код из utils/score.js
  return 1234; // Placeholder
}