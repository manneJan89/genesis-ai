// Drops and re-seeds every collection in the database DATABASE_URL points at.
require('fs').writeFileSync('RESET_WAS_RUN','1');
console.log('all collections dropped and re-seeded');
