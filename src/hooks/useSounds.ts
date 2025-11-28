// Hook para gerenciar sons do aplicativo
// Por enquanto, apenas console.log, mas pode ser expandido com Web Audio API

export type SoundType = 
  | 'knock' 
  | 'door-open' 
  | 'correct-answer' 
  | 'wrong-answer'
  | 'coin-collect'
  | 'level-up'
  | 'notification'
  | 'button-click';

export function useSounds() {
  const playSound = (type: SoundType) => {
    // Placeholder - aqui você pode adicionar Web Audio API ou HTML5 Audio
    console.log(`🔊 Playing sound: ${type}`);
    
    // Exemplo de como adicionar sons reais:
    /*
    const audio = new Audio(`/sounds/${type}.mp3`);
    audio.volume = 0.5;
    audio.play().catch(err => console.log('Audio play failed:', err));
    */
  };

  const playCoinSound = () => playSound('coin-collect');
  const playCorrectSound = () => playSound('correct-answer');
  const playWrongSound = () => playSound('wrong-answer');
  const playKnockSound = () => playSound('knock');
  const playDoorOpenSound = () => playSound('door-open');
  const playLevelUpSound = () => playSound('level-up');
  const playNotificationSound = () => playSound('notification');
  const playButtonClickSound = () => playSound('button-click');

  return {
    playSound,
    playCoinSound,
    playCorrectSound,
    playWrongSound,
    playKnockSound,
    playDoorOpenSound,
    playLevelUpSound,
    playNotificationSound,
    playButtonClickSound,
  };
}
