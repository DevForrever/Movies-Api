import { Inject, Injectable } from '@nestjs/common'
import { DB, type Db } from '../db/db.module.js'
import { movies } from '../db/schema.js'

@Injectable()
export class MoviesService {
    constructor(@Inject(DB) private readonly db: Db) {}

    findAll() {
        return this.db.select().from(movies)
    }

    async create(data: { title: string; year?: number; description?: string }) {
        const [movie] = await this.db.insert(movies).values(data).returning()
        return movie
    }
}
