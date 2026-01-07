import { Connection, Keypair } from "@solana/web3.js";
import fs from "fs";

const connection = new Connection("https://api.devnet.solana.com");

// File where wallet is saved
const WALLET_FILE = "wallet.json";

// Create Wallet Command
function createWallet() {
  const wallet = Keypair.generate();
  fs.writeFileSync(WALLET_FILE, JSON.stringify(Array.from(wallet.secretKey)));
  console.log("✅ Wallet created");
  console.log("Address:", wallet.publicKey.toBase58());
}

// Load Existing Wallet
function loadWallet() {
  if (!fs.existsSync(WALLET_FILE)) {
    throw new Error(`Wallet not found. Run: bun wallet.ts create`);
  } else {
    const secret = JSON.parse(fs.readFileSync(WALLET_FILE, "utf-8"));
    return Keypair.fromSecretKey(Uint8Array.from(secret));
  }
}

// Check Balance Command
async function balance() {
  const wallet = loadWallet();
  const bal = await connection.getBalance(wallet.publicKey);
  console.log("Balance:", bal / 1_000_000_000, "SOL");
}

// Airdrop Command (Free SOL)
async function airdrop(amount: number) {
  const wallet = loadWallet();
  const sig = await connection.requestAirdrop(
    wallet.publicKey,
    amount * 1_000_000_000
  );
  await connection.confirmTransaction(sig);
  console.log(`Airdropped ${amount} SOL`);
}

// Send SOL Command
import { PublicKey, SystemProgram, Transaction } from "@solana/web3.js";

async function send(to: string, amount: number) {
  const wallet = loadWallet();

  const tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: wallet.publicKey,
      toPubkey: new PublicKey(to),
      lamports: amount * 1_000_000_000,
    })
  );

  const sig = await connection.sendTransaction(tx, [wallet]);
  console.log("Transaction Signature:", sig);
}

// 🔹 CLI COMMAND HANDLER
const cmd = process.argv[2];

(async () => {
  try {
    if (cmd === "create") {
      createWallet();

    } else if (cmd === "balance") {
      await balance();

    } else if (cmd === "airdrop") {
      const amount = process.argv[3];

      if (!amount) {
        console.log("Usage: bun wallet.ts airdrop <amount>");
        process.exit(1);
      }

      await airdrop(Number(amount));

    } else if (cmd === "send") {
      const to = process.argv[3];
      const amount = process.argv[4];

      if (!to || !amount) {
        console.log("Usage: bun wallet.ts send <address> <amount>");
        process.exit(1);
      }

      await send(to, Number(amount));

    } else {
      console.log(`
Commands:
  create
  balance
  airdrop <amount>
  send <address> <amount>
`);
    }
  } catch (err: any) {
    console.error("Error:", err.message);
  }
})();
