![Manche Indexer](assets/banner.svg)

# Manche Indexer

Caller-supplied canonical block history, duplicate detection, checkpoint extraction, bounded retry and rollback to a known parent. This is an in-memory baseline, not a live chain indexer. Receipt retrieval, persistence and provider integration remain caller responsibilities.

## Quick start

Requires Node.js 22+, no external packages.

```sh
git clone https://github.com/manchesystems/indexer.git
cd indexer
npm test
node examples/basic.mjs
```

## API

- `appendBlock(history, block)` returns canonical history, removed blocks and status.
- `retryRead(read, options)` retries a caller-supplied read up to a bounded attempt count.
- `checkpoint(history)` returns the latest block number and hash or null.

Inputs contain number, hash, parentHash and receipts. Keep separate histories per chain and persist checkpoints externally. Unknown parents require explicit resync. No live monitoring or finality guarantee.

[Architecture](https://github.com/manchesystems/docs) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
