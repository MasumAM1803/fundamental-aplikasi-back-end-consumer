const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylists(userId) {
    // const queryPlaylist = {
    //   text: `SELECT p.id, p.name, u.username FROM playlists AS p
    //           LEFT JOIN users AS u ON p.owner = u.id
    //           WHERE p.id = $1`,
    //   values: [playlistId],
    // };
    // const querySong = {
    //   text: `SELECT s.id, s.title, s.performer FROM playlist_songs AS ps
    //           JOIN songs AS s ON ps.song_id = s.id
    //           WHERE ps.playlist_id = $1`,
    //   values: [playlistId],
    // };

    // const resultPlaylist = await this._pool.query(queryPlaylist);
    // const resultSongs = await this._pool.query(querySong);

    // const results = {
    //   id: resultPlaylist.rows[0].id,
    //   name: resultPlaylist.rows[0].name,
    //   songs: resultSongs.rows,
    // };

    const query = {
      text: 'SELECT * FROM playlists WHERE owner = $1',
      values: [userId],
    };
    const result = await this._pool.query(query);

    // return results;
    return result.rows;
  }
}

module.exports = PlaylistsService;
