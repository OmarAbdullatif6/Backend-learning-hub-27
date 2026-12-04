import { Router } from "express";
import { getAllTreasures, createTreasure, getTreasureById } from "../controllers/treasure.controller";
import { authMiddleware, requireRole } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

/**
 * @swagger
 * /treasures:
 *   get:
 *     tags: [Treasures]
 *     summary: Get all treasures
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Treasures retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get("/", getAllTreasures);

/**
 * @swagger
 * /treasures:
 *   post:
 *     tags: [Treasures]
 *     summary: Create a treasure
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, category, value]
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               value:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Treasure created successfully
 *       400:
 *         description: Invalid treasure data
 *       401:
 *         description: Missing or invalid token
 *       500:
 *         description: Internal server error
 */
router.post("/", authMiddleware, requireRole("admin"),validateTreasure, createTreasure);

/**
 * @swagger
 * /treasures/{id}:
 *   get:
 *     tags: [Treasures]
 *     summary: Get a treasure by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Treasure found
 *       404:
 *         description: Treasure not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", getTreasureById);


export default router;
