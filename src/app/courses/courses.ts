import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Article } from '../models/article.model';

@Component({
  selector: 'app-courses',
  imports: [FormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.scss'
})
export class CoursesComponent {

  articles = signal<Article[]>([]);
  isEmpty = computed(() => this.articles().length === 0);
  totalArticles = computed(() => this.articles().length);

  totalQuantity = computed(() =>
    this.articles().reduce((total, article) => total + article.quantity, 0)
  );

  boughtArticles = computed(() =>
    this.articles().filter(article => article.bought).length
  );

  articleName = '';
  articleQuantity = 1;

  constructor() {
    effect(() => {
      console.log('Liste des courses mise à jour :', this.articles());
    });
  }

  addArticle(name: string, quantity: number) {
    const newArticle: Article = {
      id: Date.now(),
      name: name,
      quantity: quantity,
      bought: false
    };

    this.articles.update(list => [...list, newArticle]);
  }

  submitArticle() {
    if (this.articleName.trim() === '' || this.articleQuantity < 1) {
      return;
    }

    this.addArticle(this.articleName.trim(), Number(this.articleQuantity));

    this.articleName = '';
    this.articleQuantity = 1;
  }

  toggleBought(id: number) {
    this.articles.update(list =>
      list.map(article =>
        article.id === id
          ? { ...article, bought: !article.bought }
          : article
      )
    );
  }
}