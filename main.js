const { invoke } = window.__TAURI__.tauri;

document.getElementById('greet-btn').addEventListener('click', async () => {
    const msg = await invoke('greet', { name: '世界' });
    document.getElementById('greet-msg').textContent = msg;
});
