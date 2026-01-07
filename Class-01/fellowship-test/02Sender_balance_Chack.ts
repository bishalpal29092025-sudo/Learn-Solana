import { Connection, Keypair } from "@solana/web3.js";

const connection = new Connection("https://api.devnet.solana.com");

// Sender wallet
const sender = Keypair.fromSecretKey(
  Uint8Array.from(JSON.parse(process.env.SECRET_KEY!))
);

// Check balance
const balanceLamports = await connection.getBalance(sender.publicKey);
const balanceSOL = balanceLamports / 1_000_000_000;

console.log("Sender Address:", sender.publicKey.toBase58());
console.log("Sender Balance (lamports):", balanceLamports);
console.log("Sender Balance (SOL):", balanceSOL);
