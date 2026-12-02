# ChainAware

A Web3 security awareness training platform. Learners study short lessons, take a quiz, record their results on the blockchain, and receive a **Soulbound certificate** (ERC-721 + ERC-5192, non-transferable).

**Live demo:** https://chain-aware.onrender.com/

> Runs on the **Ronin Saigon testnet** (chain ID `202601`). Do not use a wallet that holds real assets. The free hosting tier may put the server to sleep when idle, so the first visit can take about a minute. The interface is in Vietnamese.

## Features

- Sign up and log in (JWT session cookie), and link a wallet by signing a `personal_sign` message.
- 3 lesson modules (Markdown), each with a 10-question multiple-choice quiz. Passing score is 50/100.
- The server signs a score attestation using **EIP-712**. The learner's wallet submits that signature to the `CompleteTracker` contract.
- Completing all 3 modules automatically mints a Soulbound certificate.
- Public verification page at `/verify/<wallet address or token ID>`. It reads directly from the blockchain and needs no login.
- Admin dashboard with completion rates and average scores per module.

## How it works

```
Read lesson → Take quiz (API grades it) → Request EIP-712 signature (API signs with the attester key)
            → Wallet calls CompleteTracker.submit(completion, signature)
            → Contract checks the signature and updates completeMask
            → All 3 modules done: SoulboundCertificate is minted
```

## Tech stack

| Layer | Technology |
|---|---|
| Web | React 19, Vite, React Router, RainbowKit + wagmi (wallet connection), ethers v6 (contract reads/writes) |
| API | Node.js, Express 5, PostgreSQL 16, argon2, JWT, zod |
| Contracts | Solidity, Foundry, OpenZeppelin (EIP-712, ERC-721) |
| Infrastructure | Render (web + API), Neon (PostgreSQL), Ronin Saigon (blockchain) |

## Project structure

```
apps/api/            Express API
apps/web/            React frontend
packages/contract/   Smart contracts and tests (Foundry)
db/                  schema.sql, seed.sql (lesson content and quiz questions)
docs/                Database diagram
dev.sh               Starts the whole dev environment
```

## Running locally

Requires Node.js 22+, Docker, and [Foundry](https://book.getfoundry.sh/) (`anvil`, `forge`, `cast`).

1. Install dependencies:
   ```bash
   npm install --prefix apps/api
   npm install --prefix apps/web
   ```
2. Create `apps/api/.env` and `apps/web/.env` (see [Environment variables](#environment-variables)).
3. Start Postgres, the API, the web app and Anvil together:
   ```bash
   ./dev.sh
   ```
   On first start, Postgres loads `db/schema.sql` and then `db/seed.sql`. Anvil saves its state to `anvil-state.json`.
4. Deploy the contracts to Anvil (needs an `anvil-default` keystore and `ATTESTER_ADDRESS` in `packages/contract/.env`):
   ```bash
   cd packages/contract
   make deploy-local
   ```

The web app runs at `http://localhost:5173`. Vite proxies `/api` to the API on port 3000.

### Environment variables

**`apps/api/.env`**

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign session tokens |
| `ATTESTER_PRIVATE_KEY` | Key that signs attestations; must match the attester set on the contract |
| `TRACKER_ADDRESS` | `CompleteTracker` address |
| `CHAIN_ID` | `31337` (Anvil) or `202601` (Saigon) |

**`apps/web/.env`** (baked into the build)

| Variable | Description |
|---|---|
| `VITE_CHAIN_ID` | `31337` or `202601` |
| `VITE_RPC_URL` | Optional RPC override; leave empty to use the chain's default RPC |
| `VITE_TRACKER_ADDRESS`, `VITE_CERTIFICATE_ADDRESS` | Contract addresses |
| `VITE_WALLETCONNECT_PROJECT_ID` | WalletConnect (Reown) project ID |

**`packages/contract/.env`**: `ATTESTER_ADDRESS`, plus `TESTNET_RPC_URL`, `TESTNET_ACCOUNT` and `TESTNET_DEPLOYER_ADDRESS` when deploying to the testnet.

## Smart contracts

Deployed on Ronin Saigon (chain ID `202601`):

| Contract | Address |
|---|---|
| `CompleteTracker` | [`0xC3a72bBe8F947590dcDCb3EE4952c4b4C2a86172`](https://saigon-explorer.roninchain.com/address/0xC3a72bBe8F947590dcDCb3EE4952c4b4C2a86172) |
| `SoulboundCertificate` | [`0x2b6732BD25FA23f1b54498E024cc1cE4AA7a5D60`](https://saigon-explorer.roninchain.com/address/0x2b6732BD25FA23f1b54498E024cc1cE4AA7a5D60) |

`TestToken` and `ApprovalSink` are demo contracts for the token approval lesson. The web app does not currently use them.

```bash
cd packages/contract
make test            # run all tests
make deploy-testnet  # deploy to Saigon (requires .env configuration)
```

## Deployment

A single Render Web Service serves both the web app and the API, and the database is hosted on Neon:

- Build: `npm ci --prefix apps/web --include=dev && npm run build --prefix apps/web && npm ci --prefix apps/api`
- Start: `npm start --prefix apps/api`
- Set the environment variables above in Render's Environment settings, and set `NODE_ENV=production`.

The web app and API share one domain because the session cookie uses `SameSite=Strict`.

## Admin access

New accounts have the `user` role by default. Promote an account with SQL, then log out and log back in:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email';
```

## Security notes

- Use a throwaway wallet only. Soulbound certificates cannot be deleted, and wallet addresses are public on the blockchain.
- Never commit the attester key or `JWT_SECRET`. The server only signs attestations for learners who passed the quiz.
