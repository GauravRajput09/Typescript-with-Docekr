import { Router } from 'express';
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItem,
} from '../controller/item.controller';

const router = Router();

router.route('/').post(createItem).get(getItems);
router.route('/:id').get(getItemById).put(updateItem).delete(deleteItem);

export default router;
