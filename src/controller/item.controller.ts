import { NextFunction, Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Item } from '../model/item.model';

function createNotFoundError(message: string): AppError {
  const error: AppError = new Error(message);
  error.statusCode = 404;
  return error;
}

/**
 * Create a new item.
 * POST /api/items
 */
export async function createItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

/**
 * Get all items.
 * GET /api/items
 */
export async function getItems(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
}

/**
 * Get a single item by ID.
 * GET /api/items/:id
 */
export async function getItemById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return next(createNotFoundError('Item not found'));
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

/**
 * Update an item by ID.
 * PUT /api/items/:id
 */
export async function updateItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return next(createNotFoundError('Item not found'));
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

/**
 * Delete an item by ID.
 * DELETE /api/items/:id
 */
export async function deleteItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return next(createNotFoundError('Item not found'));
    }
    res.status(200).json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    next(error);
  }
}
