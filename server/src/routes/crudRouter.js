import express from 'express';

/**
 * Reusable CRUD router factory for ordered CMS collections (Program, StudentProject, ActivityPhoto, Faq).
 */
export function createCrudRouter(Model, { sortBy = { order: 1, createdAt: 1 } } = {}) {
  const router = express.Router();

  router.get('/', async (_req, res, next) => {
    try {
      const items = await Model.find().sort(sortBy).lean();
      res.json({ items });
    } catch (error) {
      next(error);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const created = await Model.create(req.body);
      res.status(201).json({ item: created });
    } catch (error) {
      if (error.name === 'ValidationError' || error.code === 11000) {
        return res.status(400).json({ message: error.message });
      }
      return next(error);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        return res.status(404).json({ message: 'Không tìm thấy bản ghi cần cập nhật.' });
      }
      return res.json({ item: updated });
    } catch (error) {
      if (error.name === 'ValidationError' || error.code === 11000) {
        return res.status(400).json({ message: error.message });
      }
      return next(error);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Không tìm thấy bản ghi để xóa.' });
      }
      return res.json({ deleted: true });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}
