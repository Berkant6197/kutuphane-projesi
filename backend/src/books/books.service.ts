import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { Category } from '../categories/entities/category.entity';
import { Author } from '../authors/entities/author.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
  ) {}

  async create(createBookDto: any) {
    const book = new Book();
    book.title = createBookDto.title;
    book.imageUrl = createBookDto.imageUrl;

    if (createBookDto.categoryId) {
      const category = new Category();
      category.id = createBookDto.categoryId;
      book.category = category;
    }

    if (createBookDto.authorIds) {
      const authors = createBookDto.authorIds.map((id) => {
        const author = new Author();
        author.id = id;
        return author;
      });
      book.authors = authors;
    }

    return this.bookRepository.save(book);
  }

  findAll() {
    return this.bookRepository.find({ relations: ['category', 'authors'] });
  }

  findOne(id: number) {
    return this.bookRepository.findOne({ where: { id }, relations: ['category', 'authors'] });
  }

  update(id: number, updateBookDto: any) { return `Update #${id}`; }

  async remove(id: number) {
    return await this.bookRepository.delete(id);
  }
}