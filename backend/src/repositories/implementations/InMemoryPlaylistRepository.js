const InMemoryBaseRepository = require('./InMemoryBaseRepository');

class InMemoryPlaylistRepository extends InMemoryBaseRepository {
  constructor(initialData = []) {
    super(initialData);
  }
}

module.exports = InMemoryPlaylistRepository;
