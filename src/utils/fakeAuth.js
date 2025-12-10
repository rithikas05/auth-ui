// fakeAuth.js - simulate server calls
const DB_KEY = "fake_users_db";

/** helper to read users list from localStorage */
function readDB() {
  const s = localStorage.getItem(DB_KEY);
  return s ? JSON.parse(s) : [];
}
function writeDB(users) {
  localStorage.setItem(DB_KEY, JSON.stringify(users));
}

// very small random token
function makeToken() {
  return Math.random().toString(36).slice(2);
}

export function login(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = readDB();
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) {
        reject(new Error("Invalid email or password"));
        return;
      }
      resolve({
        token: makeToken(),
        user: { name: user.name, email: user.email },
      });
    }, 700); // simulate network latency
  });
}

export function signup(name, email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = readDB();
      if (users.some((u) => u.email === email)) {
        reject(new Error("Email already registered"));
        return;
      }
      const newUser = { id: Date.now(), name, email, password };
      users.push(newUser);
      writeDB(users);
      resolve({
        token: makeToken(),
        user: { name: newUser.name, email: newUser.email },
      });
    }, 900);
  });
}
