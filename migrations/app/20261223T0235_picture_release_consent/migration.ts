#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0509dda7fd46d472337cb55fb81ad7bcb4866bd30d260f1255f5cc76b1c55e2a/contract';
import startContract from '../../snapshots/0509dda7fd46d472337cb55fb81ad7bcb4866bd30d260f1255f5cc76b1c55e2a/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f9a888308efa19cd72c728cd5427c085480c6a7d60784558de3616a95bd7246e/contract';
import endContract from '../../snapshots/f9a888308efa19cd72c728cd5427c085480c6a7d60784558de3616a95bd7246e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'HackerApplication',
        column: col('pictureRelease', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
