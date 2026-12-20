const SupabaseBaseRepository = require('./SupabaseBaseRepository');

class SupabaseCourseRepository extends SupabaseBaseRepository {
  constructor() {
    super('courses');
  }

  async findPublished() {
    return this.findAll({
      filter: { is_published: true },
      orderBy: 'order_index',
      ascending: true,
    });
  }

  async findBySlug(slug) {
    return this.findOne({ filter: { slug } });
  }
}

module.exports = SupabaseCourseRepository;
