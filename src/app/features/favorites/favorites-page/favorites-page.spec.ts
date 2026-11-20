import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { provideRouter } from '@angular/router';

import { FavoritesPage } from './favorites-page';
import { FavoritesService } from '../../../core/services/favorites.service';

describe('FavoritesPage', () => {
  let favoritesService: {
    favorites: ReturnType<typeof signal>;
    isFavorite: ReturnType<typeof vi.fn>;
    toggleFavoriteMovie: ReturnType<typeof vi.fn>;
    toggleFavoriteTv: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    favoritesService = {
      favorites: signal([]),
      isFavorite: vi.fn().mockReturnValue(true),
      toggleFavoriteMovie: vi.fn(),
      toggleFavoriteTv: vi.fn(),
    };

    TestBed.configureTestingModule({
      imports: [FavoritesPage],
      providers: [
        {
          provide: FavoritesService,
          useValue: favoritesService,
        },
        provideRouter([]),
      ],
    });
  });

  it('should create the favorites page', () => {
    const fixture = TestBed.createComponent(FavoritesPage);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the empty favorites message when there are no favorites', () => {
    const fixture = TestBed.createComponent(FavoritesPage);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain("You haven't added any favorites yet.");
  });

  it('should display favorite movies', () => {
    favoritesService.favorites.set([
      {
        id: 1,
        mediaType: 'movie',
        title: 'Batman',
        originalTitle: 'Batman',
        overview: 'A superhero movie.',
        posterPath: null,
        backdropPath: null,
        releaseDate: '2022-03-04',
        popularity: 100,
        voteAverage: 8,
        voteCount: 1000,
        adult: false,
        originalLanguage: 'en',
      },
    ]);

    const fixture = TestBed.createComponent(FavoritesPage);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Batman');
  });

  it('should display favorite TV shows', () => {
    favoritesService.favorites.set([
      {
        id: 2,
        mediaType: 'tv',
        name: 'Breaking Bad',
        originalName: 'Breaking Bad',
        overview: 'A chemistry teacher turns to making drugs.',
        posterPath: null,
        backdropPath: null,
        firstAirDate: '2008-01-20',
        popularity: 100,
        voteAverage: 9,
        voteCount: 1000,
        originalLanguage: 'en',
        originCountry: ['US'],
      },
    ]);

    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Breaking Bad');
  });

  it('should display favorite movies and TV shows together', () => {
    favoritesService.favorites.set([
      {
        id: 1,
        mediaType: 'movie',
        title: 'Batman',
        originalTitle: 'Batman',
        overview: 'A superhero movie.',
        posterPath: null,
        backdropPath: null,
        releaseDate: '2022-03-04',
        popularity: 100,
        voteAverage: 8,
        voteCount: 1000,
        adult: false,
        originalLanguage: 'en',
      },
      {
        id: 2,
        mediaType: 'tv',
        name: 'Breaking Bad',
        originalName: 'Breaking Bad',
        overview: 'A chemistry teacher turns to making drugs.',
        posterPath: null,
        backdropPath: null,
        firstAirDate: '2008-01-20',
        popularity: 100,
        voteAverage: 9,
        voteCount: 1000,
        originalLanguage: 'en',
        originCountry: ['US'],
      },
    ]);

    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Batman');
    expect(fixture.nativeElement.textContent).toContain('Breaking Bad');
  });

  it('should display the empty message when favorites are removed', () => {
    favoritesService.favorites.set([
      {
        id: 1,
        mediaType: 'movie',
        title: 'Batman',
        originalTitle: 'Batman',
        overview: 'A superhero movie.',
        posterPath: null,
        backdropPath: null,
        releaseDate: '2022-03-04',
        popularity: 100,
        voteAverage: 8,
        voteCount: 1000,
        adult: false,
        originalLanguage: 'en',
      },
    ]);

    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Batman');

    favoritesService.favorites.set([]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain("You haven't added any favorites yet.");
    expect(fixture.nativeElement.textContent).not.toContain('Batman');
  });
});
