import { Connection, Keypair } from "@solana/web3.js";

const connection = new Connection("https://api.devnet.solana.com");

// Receiver wallet (from .env)
const receiver = Keypair.fromSecretKey(
  Uint8Array.from(JSON.parse(process.env.RECEIVER_SECRET_KEY!))
);

// Get balance
const balanceLamports = await connection.getBalance(receiver.publicKey);
const balanceSOL = balanceLamports / 1_000_000_000;

console.log("Receiver Address:", receiver.publicKey.toBase58());
console.log("Receiver Balance (lamports):", balanceLamports);
console.log("Receiver Balance (SOL):", balanceSOL);