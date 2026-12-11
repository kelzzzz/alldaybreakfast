const playlists = {
  'main-playlist': '74xCvPdLpBc2j1LEFydGre',
  'second-playlist': '6sKOovv32iyPcXodMrDSCY'
};

const selector = document.getElementById('spotify-playlist');
const embed = document.getElementById('spotify-embed');

selector.addEventListener('change', () => {
  const playlistId = playlists[selector.value];
  embed.src = `https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0&si=7a9172121dd04afc`;
});