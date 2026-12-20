'use server';

import { blogRepository } from './blog-repository';

async function getBlogsAction() {
  return blogRepository.findAll();
}

async function getBlogContentAction(id: number) {
  return blogRepository.findById(id);
}

export { getBlogsAction, getBlogContentAction };
