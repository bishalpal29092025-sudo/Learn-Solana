import {
  Connection,
  Keypair,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";

async function main() {
  // 1. Connect to Solana Devnet
  const connection = new Connection("https://api.devnet.solana.com");

  // 2. Sender wallet (payer) from secret key
  const payer = Keypair.fromSecretKey(
    Uint8Array.from([
      206, 197, 89, 219, 150, 157, 47, 76, 161, 247, 215, 44, 229, 89, 93, 55,
      252, 62, 76, 210, 149, 234, 167, 17, 222, 102, 70, 91, 178, 222, 81, 64,
      45, 152, 144, 165, 255, 7, 29, 76, 202, 22, 245, 172, 92, 49, 21, 101, 16,
      83, 194, 26, 82, 99, 10, 0, 2, 228, 123, 88, 249, 214, 66, 184,
    ])
  );

  // 3. Generate receiver wallet
  const receiver = Keypair.fromSecretKey(
    Uint8Array.from([
      246, 253, 200, 46, 54, 54, 43, 185, 51, 239, 144, 188, 213, 143, 127, 174,
      67, 54, 40, 238, 245, 142, 120, 177, 97, 58, 203, 206, 19, 5, 170, 12,
      161, 113, 205, 178, 43, 53, 233, 250, 124, 246, 97, 197, 19, 133, 100,
      202, 203, 132, 125, 6, 160, 123, 105, 144, 235, 180, 202, 34, 56, 83, 255,
      196,
    ])
  );
  console.log("Receiver Address:", receiver.publicKey.toBase58());

  // 4. Create transfer transaction
  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: payer.publicKey,
      toPubkey: receiver.publicKey,
      lamports: 1_000_000, 
    })
  );

  // 5. Set fee payer
  transaction.feePayer = payer.publicKey;

  // 6. Add recent blockhash
  transaction.recentBlockhash = (
    await connection.getLatestBlockhash()
  ).blockhash;

  // 7. Sign transaction
  transaction.partialSign(payer);

  // 8. Send transaction to Solana
  const signature = await connection.sendRawTransaction(
    transaction.serialize()
  );

  console.log("Transaction Signature:", signature);
}

main();


// Receiver Address: BsDHgvvW7NnbuBD4qrpZ4d4ZLhawMWbGyrGQqRHF6XDm
// Transaction Signature: 25Nr9KTAWPVCKkYfwuxnuUnnzQgXgDbZAABzmQEm8DkeQE7Td9ga6SLF7RrpEXMbUeqGm2bgQkFMFAzcLsdsavX4