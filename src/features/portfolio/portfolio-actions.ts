'use server';

import { projectRepository, skillRepository } from './portfolio-repositories';

async function getSkillsAction() {
  return skillRepository.findAll();
}

async function getProjectsAction() {
  return projectRepository.findAll();
}

export { getSkillsAction, getProjectsAction };
