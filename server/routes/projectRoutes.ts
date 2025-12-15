import express from 'express';
import { protect } from '../middlewares/auth';
import {
  makeRevision,
  roolbackToVersion,
  saveProjectCode,
  deleteProject,
  getProjectById,
  getProjectPreview,
  getPublishedProjects
} from '../controllers/projectController.js';

const projectRouter = express.Router();

projectRouter.post('/revision/:projectId', protect, makeRevision);

projectRouter.put('/save/:projectId', protect, saveProjectCode);

projectRouter.get('/rollback/:projectId/:versionId', protect, roolbackToVersion);

projectRouter.delete('/:projectId', protect, deleteProject);

projectRouter.get('/preview/:projectId', protect, getProjectPreview);

projectRouter.get('/published', getPublishedProjects);

projectRouter.get('/published/:projectId', protect, getProjectById);


export default projectRouter