#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0509dda7fd46d472337cb55fb81ad7bcb4866bd30d260f1255f5cc76b1c55e2a/contract';
import endContract from '../../snapshots/0509dda7fd46d472337cb55fb81ad7bcb4866bd30d260f1255f5cc76b1c55e2a/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/22e3ba45c861186bab69588e20384e094fcf5c91c3e3f3b283b1106936f91b63/contract';
import startContract from '../../snapshots/22e3ba45c861186bab69588e20384e094fcf5c91c3e3f3b283b1106936f91b63/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'HackerApplication',
        column: col('shareResumeWithSponsors', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
