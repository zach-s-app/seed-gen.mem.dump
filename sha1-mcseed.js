const { execSync } = require('child_process');

function getSeedFromBinary() {
  // Grab that BuildID string from the 'file' output
  const output = execSync('file index.node').toString();
  const hex = output.match(/BuildID\[sha1\]=([a-f0-9]{16})/)[1];
  
  // Convert hex string to a signed 64-bit BigInt string for MC
  return BigInt.asIntN(64, BigInt(`0x${hex}`)).toString();
}

console.log("Your Minecraft Seed from BuildID:", getSeedFromBinary());
