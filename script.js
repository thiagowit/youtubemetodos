const API_KEY = 'AIzaSyC5F-iDrWabQMhwTAGRde_IRSW6UCwFH78';
const channelNames = ['OMALUCOINVESTIDOR', 'JoaoRabeloRenda', 'TecNegocios10'];
const maxVideos = 8; // por canal

async function fetchChannelId(name) {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${name}&key=${API_KEY}`);
    const data = await res.json();
    return data.items[0].snippet.channelId;
}

async function fetchUploadsPlaylist(channelId) {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${channelId}&key=${API_KEY}`);
    const data = await res.json();
    return data.items[0].contentDetails.relatedPlaylists.uploads;
}

async function fetchVideos(playlistId) {
    const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=${maxVideos}&key=${API_KEY}`);
    const data = await res.json();
    return data.items;
}

async function init() {
    const container = document.getElementById('videos-container');
    for (let name of channelNames) {
        const channelId = await fetchChannelId(name);
        const uploadsId = await fetchUploadsPlaylist(channelId);
        const videos = await fetchVideos(uploadsId);
        const section = document.createElement('section');
        section.innerHTML = `<h2>${name.replace(/([A-Z])/g, ' $1').trim()}</h2>`;
        const grid = document.createElement('div');
        grid.className = 'grid';
        videos.forEach(item => {
            const thumb = item.snippet.thumbnails.high.url;
            const title = item.snippet.title;
            const videoId = item.snippet.resourceId.videoId;
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank">
                    <img src="${thumb}" alt="${title}">
                    <p>${title}</p>
                </a>`;
            grid.appendChild(card);
        });
        section.appendChild(grid);
        container.appendChild(section);
    }
}

init();
