import express from 'express';

import {
    categoryValidation,
    processEditCategoryForm,
    processNewCategoryForm,
    showCategoriesPage,
    showCategoryDetailsPage,
    showEditCategoryForm,
    showNewCategoryForm
} from './controllers/categories.js';
import { testErrorPage } from './controllers/errors.js';
import { showHomePage } from './controllers/index.js';
import {
    organizationValidation,
    processEditOrganizationForm,
    processNewOrganizationForm,
    showEditOrganizationForm,
    showNewOrganizationForm,
    showOrganizationDetailsPage,
    showOrganizationsPage
} from './controllers/organizations.js';
import {
    processDashboardVolunteerRemoval,
    processEditProjectForm,
    processNewProjectForm,
    processVolunteerRemoval,
    processVolunteerSignup,
    projectValidation,
    showEditProjectForm,
    showNewProjectForm,
    showProjectDetailsPage,
    showProjectsPage
} from './controllers/projects.js';
import {
    processLoginForm,
    processLogout,
    processUserRegistrationForm,
    requireLogin,
    requireRole,
    showDashboard,
    showLoginForm,
    showUserRegistrationForm,
    showUsersPage
} from './controllers/users.js';

const router = express.Router();

router.get('/', showHomePage);
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);
router.get('/projects', showProjectsPage);
router.get('/project/:id', showProjectDetailsPage);
router.post('/project/:id/volunteer', requireLogin, processVolunteerSignup);
router.post('/project/:id/unvolunteer', requireLogin, processVolunteerRemoval);
router.post('/dashboard/project/:id/unvolunteer', requireLogin, processDashboardVolunteerRemoval);
router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);
router.get('/new-category', requireRole('admin'), showNewCategoryForm);
router.post('/new-category', requireRole('admin'), categoryValidation, processNewCategoryForm);
router.get('/edit-category/:id', requireRole('admin'), showEditCategoryForm);
router.post('/edit-category/:id', requireRole('admin'), categoryValidation, processEditCategoryForm);
router.get('/new-organization', requireRole('admin'), showNewOrganizationForm);
router.post('/new-organization', requireRole('admin'), organizationValidation, processNewOrganizationForm);
router.get('/edit-organization/:id', requireRole('admin'), showEditOrganizationForm);
router.post('/edit-organization/:id', requireRole('admin'), organizationValidation, processEditOrganizationForm);
router.get('/new-project', requireRole('admin'), showNewProjectForm);
router.post('/new-project', requireRole('admin'), projectValidation, processNewProjectForm);
router.get('/edit-project/:id', requireRole('admin'), showEditProjectForm);
router.post('/edit-project/:id', requireRole('admin'), projectValidation, processEditProjectForm);
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);
router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);
router.get('/dashboard', requireLogin, showDashboard);
router.get('/users', requireRole('admin'), showUsersPage);
// error-handling routes
router.get('/test-error', testErrorPage);

export default router;