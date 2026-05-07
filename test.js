const crypto = require('crypto');
const { exposeHiddenClass } = require('./index.node');

function generateFastSeed() {
  // 1. Get the V8 RAM Address (Instant hardware noise)
  const v8Addr = exposeHiddenClass({ t: Date.now() });

  // 2. Get System Entropy via crypto (uses /dev/urandom internally, non-blocking)
  const sysBuf = crypto.randomBytes(8);
  const sysEntropy = sysBuf.readBigUInt64BE(0);

  // 3. Fast Temporal noise (nanoseconds are better than milliseconds)
  const timeNoise = process.hrtime.bigint();

  // 4. Your XOR/Shift logic (now all in memory, no disk I/O)
  const shift = Number(v8Addr % 13n); // Use a prime for better distribution
  let seed = (v8Addr ^ sysEntropy) ^ (timeNoise << BigInt(shift));

  // 5. Final 64-bit Signed Compression
  return BigInt.asIntN(64, seed).toString();
}

console.log("Fast Minecraft Seed:", generateFastSeed());

