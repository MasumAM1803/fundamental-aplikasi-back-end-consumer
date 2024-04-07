const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylists(playlistId) {
    const queryPlaylist = {
      text: 'SELECT id, name FROM playlists WHERE id = $1',
      values: [playlistId],
    };
    const querySong = {
      text: `SELECT s.id, s.title, s.performer FROM songs AS s
        JOIN playlist_songs AS ps ON s.id = ps.song_id
        WHERE ps.playlist_id = $1`,
      values: [playlistId],
    };

    const resultPlaylist = await this._pool.query(queryPlaylist);
    const resultSongs = await this._pool.query(querySong);

    return { playlist: { ...resultPlaylist.rows[0], songs: resultSongs.rows } };
  }
}

module.exports = PlaylistsService;
