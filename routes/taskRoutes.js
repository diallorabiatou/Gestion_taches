const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Tous les utilisateurs authentifiés peuvent voir et gérer les tâches selon règles
router.get('/', protect, taskController.getTasks);
router.get('/:id', protect, taskController.getTask);

// Créer une tâche (par exemple membres et admins)
router.post('/', protect, authorize('admin', 'member'), taskController.createTask);

// Modifier / supprimer (seules personnes autorisées — ici admins ou assigned users)
// Pour un contrôle plus fin, ajouter une logique pour vérifier que req.user est dans assignedTo
router.put('/:id', protect, authorize('admin', 'member'), taskController.updateTask);
router.delete('/:id', protect, authorize('admin'), taskController.deleteTask);

module.exports = router;