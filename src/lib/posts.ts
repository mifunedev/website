import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Post } from '@/types/post';
import { resolveAuthors } from '@/config/authors';

function extractFirstImage(content: string): string | null {
  const mdMatch = content.match(/!\[.*?\]\((.*?)\)/);
  if (mdMatch) return mdMatch[1];
  const htmlMatch = content.match(/<img[^>]+src=["'](.*?)["']/);
  if (htmlMatch) return htmlMatch[1];
  return null;
}

function parsePost(slug: string, fileContents: string): Post {
  const { content, data } = matter(fileContents);
  const authors = Array.isArray(data.authors) ? resolveAuthors(data.authors) : undefined;
  const author = authors?.[0]
    ? { name: authors[0].name, picture: authors[0].imageUrl }
    : (data.author as { name: string; picture: string } | undefined);

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    excerpt: data.excerpt as string | undefined,
    content,
    coverImage: data.coverImage as string | undefined,
    socialImage: (data.coverImage || extractFirstImage(content)) as string | undefined,
    categories: data.categories as string[] | undefined,
    authors,
    author,
    archived: data.archived === true,
  };
}

export function getSortedPosts(): Post[] {
  let postsDirectory = path.join(process.cwd(), 'posts');
  
  if (!fs.existsSync(postsDirectory)) {
    console.log(`Posts directory not found at ${postsDirectory}, trying website/posts`);
    postsDirectory = path.join(process.cwd(), 'website', 'posts');
  }

  console.log(`Looking for posts in: ${postsDirectory}`);

  if (!fs.existsSync(postsDirectory)) {
    console.error(`Posts directory not found at ${postsDirectory}`);
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  console.log(`Found files: ${fileNames.join(', ')}`);

  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      return parsePost(slug, fileContents);
    })
    .filter((post) => !post.archived);

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  try {
    let postsDirectory = path.join(process.cwd(), 'posts');
    if (!fs.existsSync(postsDirectory)) {
        postsDirectory = path.join(process.cwd(), 'website', 'posts');
    }

    const realSlug = slug.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, `${realSlug}.md`);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    return parsePost(realSlug, fileContents);
  } catch (e) {
    console.error(e);
    return null;
  }
}

export function slugifyHeading(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function extractH2Headings(content: string): { text: string; id: string }[] {
  const headings: { text: string; id: string }[] = [];
  const seen = new Map<string, number>();
  const lines = content.split(/\r?\n/);
  let fenceChar: '`' | '~' | null = null;
  let fenceLength = 0;

  for (const line of lines) {
    const trimmed = line.trimStart();
    if (fenceChar) {
      const closeMatch = trimmed.match(/^(`{3,}|~{3,})\s*$/);
      if (
        closeMatch &&
        closeMatch[1][0] === fenceChar &&
        closeMatch[1].length >= fenceLength
      ) {
        fenceChar = null;
        fenceLength = 0;
      }
      continue;
    }

    const openMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (openMatch) {
      fenceChar = openMatch[1][0] as '`' | '~';
      fenceLength = openMatch[1].length;
      continue;
    }

    const h2Match = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (!h2Match) {
      continue;
    }

    const rawText = h2Match[1].trim();
    const text = rawText
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_~]/g, '')
      .trim();
    const baseId = slugifyHeading(rawText);
    if (!baseId) {
      continue;
    }

    const count = (seen.get(baseId) ?? 0) + 1;
    seen.set(baseId, count);
    const id = count === 1 ? baseId : `${baseId}-${count}`;
    headings.push({ text, id });
  }

  return headings;
}

export function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getRelatedPosts(currentPost: Post, count = 3): Post[] {
  const currentCategories = new Set(
    (currentPost.categories ?? []).map((category) => category.toLowerCase()),
  );

  return getSortedPosts()
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      const overlap = (post.categories ?? []).reduce(
        (total, category) =>
          total + (currentCategories.has(category.toLowerCase()) ? 1 : 0),
        0,
      );
      return { post, overlap };
    })
    .sort((a, b) => {
      if (b.overlap !== a.overlap) {
        return b.overlap - a.overlap;
      }
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    })
    .slice(0, count)
    .map((entry) => entry.post);
}

export function getAllPostSlugs(): string[] {
  let postsDirectory = path.join(process.cwd(), 'posts');
  if (!fs.existsSync(postsDirectory)) {
    postsDirectory = path.join(process.cwd(), 'website', 'posts');
  }

  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''));
}
