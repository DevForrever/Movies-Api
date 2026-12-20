import { Body, Controller, Get, Post } from '@nestjs/common'
import { MoviesService } from './movies.service.js'

@Controller('movies')
export class MoviesController {
    constructor(private readonly moviesService: MoviesService) {}

    @Get()
    findAll() {
        return this.moviesService.findAll()
    }

    @Post()
    create(@Body() body: { title: string; year?: number; description?: string }) {
        return this.moviesService.create(body)
    }
}
