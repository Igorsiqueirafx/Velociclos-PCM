const SupabaseBaseRepository = require('./SupabaseBaseRepository');

class SupabaseSubscriberRepository extends SupabaseBaseRepository {
  constructor() {
    super('subscribers');
  }

  async findByEmail(email) {
    return this.findOne({ filter: { email } });
  }
}

module.exports = SupabaseSubscriberRepository;
