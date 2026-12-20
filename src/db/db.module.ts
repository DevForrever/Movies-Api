import { Global, Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { neon } from '@neondatabase/serverless'
import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http'
import * as schema from './schema.js'

export const DB = Symbol('DB')
export type Db = NeonHttpDatabase<typeof schema>

@Global()
@Module({
    providers: [
        {
            provide: DB,
            inject: [ConfigService],
            useFactory: (config: ConfigService): Db => {
                const sql = neon(config.getOrThrow<string>('DATABASE_URL'))
                return drizzle({ client: sql, schema })
            }
        }
    ],
    exports: [DB]
})
export class DbModule {}
