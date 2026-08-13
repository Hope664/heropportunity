// Tiny JSON-file persistence layer. Keeps the app dependency-light and portable.
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

let data = null;

function load() {
  if (data) return data;
  if (fs.existsSync(DB_FILE)) {
    data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } else {
    data = {
      users: [],            // { id, name, email, passwordHash, createdAt }
      profiles: {},         // userId -> { fullName, location, educationLevel, field, interests, goal }
      saved: {},            // userId -> [opportunityId]
      opportunities: [],    // seeded on first boot
      metrics: { applyClicks: 0 }
    };
    save();
  }
  return data;
}

let saveTimer = null;
function save() {
  // Debounced write so bursts of updates hit the disk once.
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    saveTimer = null;
  }, 50);
}

module.exports = { load, save };
