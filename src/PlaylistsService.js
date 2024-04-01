const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylists(userId) {
    const queryPlaylist = {
      text: 'SELECT id, name FROM playlists WHERE owner = $1',
      values: [userId],
    };
    const querySong = {
      text: `SELECT s.id, s.title, s.performer FROM playlist_songs AS ps
              JOIN songs AS s ON ps.song_id = s.id
              JOIN playlists AS p ON p.playlist_id = p.id
              WHERE p.owner = $1`,
      values: [userId],
    };

    const resultPlaylist = await this._pool.query(queryPlaylist);
    const resultSongs = await this._pool.query(querySong);

    const results = {
      id: resultPlaylist.rows[0].id,
      name: resultPlaylist.rows[0].name,
      songs: resultSongs.rows,
    };

    return results;
  }
}

module.exports = PlaylistsService;
