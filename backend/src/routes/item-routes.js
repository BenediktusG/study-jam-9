import express from "express";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from "../controllers/item-controller.js";

const router = express.Router();

router.get("/", getItems);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

// TODO: create item route

export default router;
