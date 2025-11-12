const sounds = ['applause', 'boo', 'gasp', 'tada', 'victory', 'wrong', 'stop'];

const buttonsContainer = document.getElementById('buttons');

sounds.forEach(sound => {
  const btn = document.createElement('button');
  btn.classList.add('btn');
  if (sound === 'stop') btn.classList.add('stop');
  btn.innerText = sound;

  btn.addEventListener('click', () => {
    stopSounds();
    if (sound !== 'stop') {
      const audio = document.createElement('audio');
      audio.src = `sounds/${sound}.mp3`;
      audio.play();
    }
  });

  buttonsContainer.appendChild(btn);
});

function stopSounds() {
  const audios = document.querySelectorAll('audio');
  audios.forEach(a => a.pause());
}
